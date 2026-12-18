"use client";

import { useEffect, useRef, useState } from "react";
import { Cloud, HardDrive } from "lucide-react";
import { translate, type LanguageCode } from "../lib/i18n";

type GooglePickerDocument = {
  id: string;
  name: string;
  mimeType?: string;
};

type GoogleTokenResponse = {
  access_token?: string;
  error?: string;
  error_description?: string;
};

type GooglePickerEvent = Record<string, unknown>;

type GoogleDocsView = {
  setMimeTypes(mimeTypes: string): GoogleDocsView;
  setIncludeFolders(includeFolders: boolean): GoogleDocsView;
};

type GooglePickerBuilder = {
  addView(view: GoogleDocsView): GooglePickerBuilder;
  enableFeature(feature: string): GooglePickerBuilder;
  setOAuthToken(token: string): GooglePickerBuilder;
  setDeveloperKey(key: string): GooglePickerBuilder;
  setAppId(appId: string): GooglePickerBuilder;
  setCallback(callback: (event: GooglePickerEvent) => void): GooglePickerBuilder;
  build(): { setVisible(visible: boolean): void };
};

type GoogleApi = {
  accounts: {
    oauth2: {
      initTokenClient(options: {
        client_id: string;
        scope: string;
        callback: (response: GoogleTokenResponse) => void;
        error_callback: (error: { message?: string }) => void;
      }): { requestAccessToken(options: { prompt: string }): void };
    };
  };
  picker: {
    PickerBuilder: new () => GooglePickerBuilder;
    DocsView: new (viewId: string) => GoogleDocsView;
    ViewId: { DOCS: string };
    Feature: { MULTISELECT_ENABLED: string };
    Response: { ACTION: string; DOCUMENTS: string };
    Action: { PICKED: string; CANCEL: string };
  };
};

type DropboxFile = {
  name: string;
  link: string;
};

type DropboxApi = {
  isBrowserSupported(): boolean;
  choose(options: {
    success: (files: DropboxFile[]) => void;
    cancel: () => void;
    linkType: "direct";
    multiselect: boolean;
    extensions: string[];
    folderselect: false;
  }): void;
};

declare global {
  interface Window {
    gapi?: {
      load(
        name: string,
        options: {
          callback: () => void;
          onerror: () => void;
          timeout: number;
          ontimeout: () => void;
        },
      ): void;
    };
    google?: GoogleApi;
    Dropbox?: DropboxApi;
  }
}

type CloudPdfPickerProps = {
  language: LanguageCode;
  multiple: boolean;
  onFilesSelected: (files: File[]) => void;
};

const googleApiKey = process.env.NEXT_PUBLIC_GOOGLE_API_KEY ?? "";
const googleClientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID ?? "";
const googleAppId = process.env.NEXT_PUBLIC_GOOGLE_APP_ID ?? "";
const dropboxAppKey = process.env.NEXT_PUBLIC_DROPBOX_APP_KEY ?? "";
const hasGoogleConfig = Boolean(googleApiKey && googleClientId && googleAppId);

const scriptPromises = new Map<string, Promise<void>>();

function loadScript(id: string, src: string, appKey?: string): Promise<void> {
  const cachedPromise = scriptPromises.get(id);
  if (cachedPromise) return cachedPromise;

  const promise = new Promise<void>((resolve, reject) => {
    const script = window.document.createElement("script");
    script.id = id;
    script.src = src;
    script.async = true;
    script.defer = true;
    if (appKey) script.dataset.appKey = appKey;
    script.onload = () => resolve();
    script.onerror = () => {
      script.remove();
      reject(new Error(`Could not load the ${id} script.`));
    };
    window.document.head.appendChild(script);
  });
  scriptPromises.set(id, promise);
  void promise.catch(() => scriptPromises.delete(id));
  return promise;
}

async function loadGooglePicker(): Promise<void> {
  await Promise.all([
    loadScript("google-api-loader", "https://apis.google.com/js/api.js"),
    loadScript("google-identity-services", "https://accounts.google.com/gsi/client"),
  ]);
  if (!window.gapi) throw new Error("Google API Loader did not initialize.");

  await new Promise<void>((resolve, reject) => {
    window.gapi?.load("picker", {
      callback: resolve,
      onerror: () => reject(new Error("Google Picker could not be initialized.")),
      timeout: 10000,
      ontimeout: () => reject(new Error("Google Picker initialization timed out.")),
    });
  });

  if (!window.google?.accounts.oauth2 || !window.google.picker) {
    throw new Error("Google Picker did not initialize.");
  }
}

function isDropboxDirectLink(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "https:" &&
      ["dropbox.com", "dropboxusercontent.com"].some((domain) =>
        url.hostname === domain || url.hostname.endsWith(`.${domain}`),
      );
  } catch {
    return false;
  }
}

function isGooglePickerDocument(value: unknown): value is GooglePickerDocument {
  if (!value || typeof value !== "object") return false;
  return "id" in value &&
    typeof value.id === "string" &&
    "name" in value &&
    typeof value.name === "string" &&
    (!("mimeType" in value) || typeof value.mimeType === "string");
}

async function fetchDropboxPdf(file: DropboxFile): Promise<File> {
  if (!file.name.toLowerCase().endsWith(".pdf") || !isDropboxDirectLink(file.link)) {
    throw new Error("Dropbox returned an unsupported file.");
  }
  const response = await fetch(file.link);
  if (!response.ok) throw new Error(`Dropbox download failed (${response.status}).`);
  return new File([await response.blob()], file.name, { type: "application/pdf" });
}

async function fetchGooglePdf(document: GooglePickerDocument, accessToken: string): Promise<File> {
  if (!document.name.toLowerCase().endsWith(".pdf") || document.mimeType !== "application/pdf") {
    throw new Error("Google Drive returned an unsupported file.");
  }
  const response = await fetch(
    `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(document.id)}?alt=media`,
    { headers: { Authorization: `Bearer ${accessToken}` } },
  );
  if (!response.ok) throw new Error(`Google Drive download failed (${response.status}).`);
  return new File([await response.blob()], document.name, { type: "application/pdf" });
}

export default function CloudPdfPicker({
  language,
  multiple,
  onFilesSelected,
}: CloudPdfPickerProps) {
  const t = (text: string) => translate(language, text);
  const [googleReady, setGoogleReady] = useState(false);
  const [dropboxReady, setDropboxReady] = useState(false);
  const [loadingProvider, setLoadingProvider] = useState<string | null>(null);
  const [error, setError] = useState("");
  const accessTokenRef = useRef<string | null>(null);

  useEffect(() => {
    let active = true;
    if (hasGoogleConfig) {
      void loadGooglePicker()
        .then(() => {
          if (active) setGoogleReady(true);
        })
        .catch((loadError: unknown) => {
          console.error("Could not initialize Google Drive picker.", loadError);
          if (active) {
            setError(loadError instanceof Error ? loadError.message : "Google Drive picker failed to load.");
          }
        });
    }
    if (dropboxAppKey) {
      void loadScript(
        "dropbox-chooser",
        "https://www.dropbox.com/static/api/2/dropins.js",
        dropboxAppKey,
      )
        .then(() => {
          if (active) setDropboxReady(true);
        })
        .catch((loadError: unknown) => {
          console.error("Could not initialize Dropbox picker.", loadError);
          if (active) {
            setError(loadError instanceof Error ? loadError.message : "Dropbox picker failed to load.");
          }
        });
    }
    return () => {
      active = false;
    };
  }, []);

  function reportImportError(importError: unknown) {
    console.error("Could not import a PDF from cloud storage.", importError);
    const reason = importError instanceof Error ? importError.message : "Unexpected provider error.";
    setError(`${t("Could not load the selected PDF from cloud storage.")} ${reason}`);
    setLoadingProvider(null);
  }

  function openGooglePicker() {
    setError("");
    if (!hasGoogleConfig) {
      setError(
        `${t("Cloud picker setup is incomplete. Configure the public keys in the deployment environment.")} Required for Google Drive: NEXT_PUBLIC_GOOGLE_API_KEY, NEXT_PUBLIC_GOOGLE_CLIENT_ID, NEXT_PUBLIC_GOOGLE_APP_ID.`,
      );
      return;
    }
    if (!googleReady || !window.google) {
      setError("Google Drive picker is not ready. Please try again.");
      return;
    }

    setLoadingProvider("Google Drive");
    const google = window.google;
    const tokenClient = google.accounts.oauth2.initTokenClient({
      client_id: googleClientId,
      scope: "https://www.googleapis.com/auth/drive.file",
      callback: (response) => {
        if (response.error || !response.access_token) {
          setError(response.error_description ?? response.error ?? "Google authorization failed.");
          setLoadingProvider(null);
          return;
        }

        const accessToken = response.access_token;
        accessTokenRef.current = accessToken;
        const view = new google.picker.DocsView(google.picker.ViewId.DOCS)
          .setMimeTypes("application/pdf")
          .setIncludeFolders(false);
        const builder = new google.picker.PickerBuilder()
          .addView(view)
          .setOAuthToken(accessToken)
          .setDeveloperKey(googleApiKey)
          .setAppId(googleAppId)
          .setCallback((event) => {
            const action = event[google.picker.Response.ACTION];
            if (action === google.picker.Action.CANCEL) {
              setLoadingProvider(null);
              return;
            }
            if (action !== google.picker.Action.PICKED) return;

            const documents = event[google.picker.Response.DOCUMENTS];
            if (!Array.isArray(documents)) {
              reportImportError(new Error("Google Picker returned no file list."));
              return;
            }
            if (!documents.every(isGooglePickerDocument)) {
              reportImportError(new Error("Google Picker returned invalid file details."));
              return;
            }
            const selectedDocuments = multiple ? documents : documents.slice(0, 1);
            void Promise.all(
              selectedDocuments.map((document) => fetchGooglePdf(document, accessToken)),
            )
              .then(onFilesSelected)
              .catch(reportImportError)
              .finally(() => setLoadingProvider(null));
          });
        if (multiple) builder.enableFeature(google.picker.Feature.MULTISELECT_ENABLED);
        builder.build().setVisible(true);
      },
      error_callback: (authError) => {
        setError(authError.message ?? "Google authorization failed.");
        setLoadingProvider(null);
      },
    });
    try {
      tokenClient.requestAccessToken({ prompt: accessTokenRef.current ? "" : "consent" });
    } catch (authError) {
      reportImportError(authError);
    }
  }

  function openDropboxPicker() {
    setError("");
    if (!dropboxAppKey) {
      setError(
        `${t("Cloud picker setup is incomplete. Configure the public keys in the deployment environment.")} Required for Dropbox: NEXT_PUBLIC_DROPBOX_APP_KEY.`,
      );
      return;
    }
    if (!dropboxReady || !window.Dropbox) {
      setError("Dropbox picker is not ready. Please try again.");
      return;
    }
    if (!window.Dropbox.isBrowserSupported()) {
      setError("This browser does not support the Dropbox picker.");
      return;
    }

    setLoadingProvider("Dropbox");
    try {
      window.Dropbox.choose({
        success: (files) => {
          void Promise.all(files.map(fetchDropboxPdf))
            .then((selectedFiles) => onFilesSelected(multiple ? selectedFiles : selectedFiles.slice(0, 1)))
            .catch(reportImportError)
            .finally(() => setLoadingProvider(null));
        },
        cancel: () => setLoadingProvider(null),
        linkType: "direct",
        multiselect: multiple,
        extensions: [".pdf"],
        folderselect: false,
      });
    } catch (pickerError) {
      reportImportError(pickerError);
    }
  }

  return (
    <div className="mt-4 flex flex-col items-center gap-3">
      <div className="flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={openGooglePicker}
          disabled={loadingProvider !== null || (hasGoogleConfig && !googleReady)}
          aria-busy={loadingProvider === "Google Drive"}
          className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-orange-300 hover:bg-orange-50 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <HardDrive className="h-4 w-4 text-blue-600" />
          Google Drive
        </button>
        <button
          type="button"
          onClick={openDropboxPicker}
          disabled={loadingProvider !== null || (Boolean(dropboxAppKey) && !dropboxReady)}
          aria-busy={loadingProvider === "Dropbox"}
          className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-orange-300 hover:bg-orange-50 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Cloud className="h-4 w-4 text-blue-700" />
          Dropbox
        </button>
      </div>
      {error && <p role="alert" className="max-w-xl text-sm text-red-700">{error}</p>}
    </div>
  );
}
