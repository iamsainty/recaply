"use client";

import { useEffect, useState } from "react";
import { toPng } from "html-to-image";
import { jsPDF } from "jspdf";

import {
  FiCheck,
  FiCopy,
  FiDownload,
  FiFileText,
  FiImage,
  FiLayers,
  FiShare2,
  FiExternalLink,
} from "react-icons/fi";
import { FaLinkedinIn, FaWhatsapp, FaXTwitter } from "react-icons/fa6";

import type { GithubRecapData } from "@/types/github";
import { getDeveloperArchetype } from "./cards/FinaleCard";

interface Props {
  recapId: string;
  data: GithubRecapData;
  activeCardIndex: number;
}

type DownloadType = "single" | "png" | "pdf" | null;

export default function GithubSharePanel({
  recapId,
  data,
  activeCardIndex,
}: Props) {
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState<DownloadType>(null);
  const [progressText, setProgressText] = useState<string>("");
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [recapUrl, setRecapUrl] = useState("");

  useEffect(() => {
    setRecapUrl(`${window.location.origin}/github/recap-${recapId}/view`);
  }, [recapId]);

  const year = data.year ?? new Date().getFullYear();
  const topLang = data.languages[0]?.name;
  const archetype = getDeveloperArchetype(data);

  const shareText = [
    `My ${year} GitHub Recap on Recaply ${archetype.emoji}`,
    `• ${data.activity.totalContributions.toLocaleString(
      "en-US"
    )} contributions across ${data.activity.activeDays} days`,
    `• ${data.activity.longestStreak}-day longest streak`,
    topLang ? `• Top language: ${topLang}` : null,
    "",
    "See yours:",
  ]
    .filter((line) => line !== null)
    .join("\n");

  const getShareMessage = () =>
    recapUrl ? `${shareText} ${recapUrl}` : shareText;

  function showToast(type: "success" | "error", text: string) {
    setStatusMessage({ type, text });
    window.setTimeout(() => {
      setStatusMessage((current) => (current?.text === text ? null : current));
    }, 3500);
  }

  function delay(ms: number) {
    return new Promise((resolve) => window.setTimeout(resolve, ms));
  }

  async function waitForAssets() {
    if (document.fonts?.ready) {
      await document.fonts.ready;
    }

    const images = Array.from(
      document.querySelectorAll<HTMLImageElement>(
        "#github-export-container img"
      )
    );

    await Promise.all(
      images.map(async (image) => {
        if (image.complete) {
          if (image.decode) {
            await image.decode().catch(() => undefined);
          }
          return;
        }

        await new Promise<void>((resolve) => {
          image.onload = () => resolve();
          image.onerror = () => resolve();
        });
      })
    );
  }

  function getExportCards() {
    const container = document.getElementById("github-export-container");

    if (!container) {
      throw new Error("GitHub export container not found.");
    }

    return Array.from(
      container.querySelectorAll<HTMLElement>("[data-export-card]")
    );
  }

  async function captureCard(card: HTMLElement) {
    const width = card.offsetWidth;
    const height = card.offsetHeight;

    if (!width || !height) {
      throw new Error("Export card has invalid dimensions.");
    }

    return toPng(card, {
      pixelRatio: 2,
      cacheBust: true,
      width,
      height,
      canvasWidth: width * 2,
      canvasHeight: height * 2,
      style: {
        transform: "none",
        opacity: "1",
        margin: "0",
      },
    });
  }

  function downloadDataUrl(dataUrl: string, filename: string) {
    const link = document.createElement("a");
    link.href = dataUrl;
    link.download = filename;

    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  async function copyLink() {
    const urlToCopy = recapUrl || window.location.href;
    const message = `${shareText} ${urlToCopy}`;

    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      showToast("success", "Share text & link copied!");
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.prompt("Copy your recap message:", message);
    }
  }

  async function nativeShare() {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${data.profile.username}'s ${year} GitHub Recap`,
          text: shareText,
          url: recapUrl || window.location.href,
        });
      } catch {
        // User cancelled native share sheet.
      }
    } else {
      await copyLink();
    }
  }

  function openShare(url: string) {
    window.open(url, "_blank", "noopener,noreferrer");
  }

  async function downloadCurrentCardPNG() {
    try {
      setDownloading("single");
      setStatusMessage(null);
      setProgressText(`Exporting card 0${activeCardIndex + 1}...`);

      await waitForAssets();
      const cards = getExportCards();
      const target = cards[activeCardIndex] ?? cards[0];

      if (!target) {
        throw new Error("Export card not found.");
      }

      const dataUrl = await captureCard(target);
      downloadDataUrl(
        dataUrl,
        `recaply-${data.profile.username}-card-${activeCardIndex + 1}.png`
      );
      showToast("success", `Card 0${activeCardIndex + 1} saved as PNG!`);
    } catch (error) {
      console.error("Single PNG export failed:", error);
      showToast("error", "Couldn't export this card. Please try again.");
    } finally {
      setDownloading(null);
      setProgressText("");
    }
  }

  async function downloadAllPNGs() {
    try {
      setDownloading("png");
      setStatusMessage(null);

      await waitForAssets();
      const cards = getExportCards();

      if (cards.length !== 5) {
        throw new Error(`Expected 5 export cards, found ${cards.length}.`);
      }

      for (let index = 0; index < cards.length; index++) {
        setProgressText(`Exporting ${index + 1} of 5...`);
        const dataUrl = await captureCard(cards[index]);
        downloadDataUrl(
          dataUrl,
          `recaply-${data.profile.username}-card-${index + 1}.png`
        );
        await delay(400);
      }

      showToast("success", "All 5 recap cards downloaded!");
    } catch (error) {
      console.error("PNG export failed:", error);
      showToast(
        "error",
        "Couldn't download all images. Try saving one card at a time."
      );
    } finally {
      setDownloading(null);
      setProgressText("");
    }
  }

  async function downloadPDF() {
    try {
      setDownloading("pdf");
      setStatusMessage(null);
      setProgressText("Building 5-page PDF...");

      await waitForAssets();
      const cards = getExportCards();

      if (cards.length !== 5) {
        throw new Error(`Expected 5 export cards, found ${cards.length}.`);
      }

      const firstCard = cards[0];
      const pageWidth = firstCard.offsetWidth;
      const pageHeight = firstCard.offsetHeight;

      if (!pageWidth || !pageHeight) {
        throw new Error("Invalid PDF page dimensions.");
      }

      const pdf = new jsPDF({
        orientation: pageWidth > pageHeight ? "landscape" : "portrait",
        unit: "px",
        format: [pageWidth, pageHeight],
        compress: true,
      });

      for (let index = 0; index < cards.length; index++) {
        setProgressText(`Rendering page ${index + 1} of 5...`);
        const card = cards[index];
        const dataUrl = await captureCard(card);

        if (index > 0) {
          pdf.addPage([pageWidth, pageHeight]);
        }

        pdf.addImage(
          dataUrl,
          "PNG",
          0,
          0,
          pageWidth,
          pageHeight,
          undefined,
          "FAST"
        );
      }

      pdf.save(`recaply-${data.profile.username}-${year}.pdf`);
      showToast("success", "5-page PDF downloaded! Great for LinkedIn.");
    } catch (error) {
      console.error("PDF export failed:", error);
      showToast("error", "Couldn't build the PDF. Please try again.");
    } finally {
      setDownloading(null);
      setProgressText("");
    }
  }

  return (
    <section className="github-share-panel">
      <h2 className="font-display">A year worth sharing.</h2>

      <div className="share-section">
        <span className="share-section-label">YOUR RECAP LINK</span>

        <div className="share-link-actions">
          <button
            type="button"
            className="share-copy-button"
            onClick={copyLink}
          >
            {copied ? <FiCheck /> : <FiCopy />}
            {copied ? "Copied to clipboard!" : "Copy post & link"}
          </button>

          {recapUrl && (
            <a
              href={recapUrl}
              target="_blank"
              rel="noreferrer"
              className="share-preview-link"
              title="Open public view"
              aria-label="Open public recap view"
            >
              <FiExternalLink />
            </a>
          )}
        </div>
      </div>

      <div className="share-export-section">
        <span className="share-section-label">EXPORT FOR SOCIALS</span>

        <div className="share-download-actions">
          <button
            type="button"
            className="share-download-button"
            onClick={downloadCurrentCardPNG}
            disabled={downloading !== null}
          >
            <span className="download-icon">
              <FiImage />
            </span>

            <span className="download-copy">
              <strong>
                {downloading === "single"
                  ? progressText
                  : `Save Card 0${activeCardIndex + 1} (PNG)`}
              </strong>
              <small>Quick single image for X / Twitter</small>
            </span>

            <FiDownload className="download-arrow" />
          </button>

          <button
            type="button"
            className="share-download-button"
            onClick={downloadAllPNGs}
            disabled={downloading !== null}
          >
            <span className="download-icon">
              <FiLayers />
            </span>

            <span className="download-copy">
              <strong>
                {downloading === "png" ? progressText : "Download all 5 PNGs"}
              </strong>
              <small>Every card as a crisp high-res image</small>
            </span>

            <FiDownload className="download-arrow" />
          </button>

          <button
            type="button"
            className="share-download-button"
            onClick={downloadPDF}
            disabled={downloading !== null}
          >
            <span className="download-icon">
              <FiFileText />
            </span>

            <span className="download-copy">
              <strong>
                {downloading === "pdf" ? progressText : "Download 5-page PDF"}
              </strong>
              <small>Ideal for LinkedIn document carousels</small>
            </span>

            <FiDownload className="download-arrow" />
          </button>
        </div>
      </div>

      {statusMessage && (
        <div
          className={`share-toast ${
            statusMessage.type === "error" ? "is-error" : "is-success"
          }`}
          role="status"
          aria-live="polite"
        >
          {statusMessage.text}
        </div>
      )}

      <div className="share-social-section">
        <span className="share-section-label">POST DIRECTLY</span>

        <div className="share-socials">
          <button
            type="button"
            className="social-button social-x"
            onClick={() =>
              openShare(
                `https://twitter.com/intent/tweet?text=${encodeURIComponent(
                  shareText
                )}&url=${encodeURIComponent(recapUrl)}`
              )
            }
            aria-label="Share on X"
            title="Share on X"
          >
            <FaXTwitter />
          </button>

          <button
            type="button"
            className="social-button social-linkedin"
            onClick={() =>
              openShare(
                `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                  recapUrl
                )}`
              )
            }
            aria-label="Share on LinkedIn"
            title="Share on LinkedIn"
          >
            <FaLinkedinIn />
          </button>

          <button
            type="button"
            className="social-button social-whatsapp"
            onClick={() => {
              const params = new URLSearchParams({
                text: getShareMessage(),
              });
              openShare(`https://api.whatsapp.com/send?${params.toString()}`);
            }}
            aria-label="Share on WhatsApp"
            title="Share on WhatsApp"
          >
            <FaWhatsapp />
          </button>

          <button
            type="button"
            className="share-native-button"
            onClick={nativeShare}
          >
            <FiShare2 />
            <span>Share</span>
          </button>
        </div>
      </div>
    </section>
  );
}
