"use client";

import { useState } from "react";
import { toPng } from "html-to-image";
import { jsPDF } from "jspdf";

import {
  FiCheck,
  FiCopy,
  FiDownload,
  FiFileText,
  FiImage,
  FiShare2,
  FiExternalLink,
} from "react-icons/fi";

import { FaLinkedinIn, FaWhatsapp, FaXTwitter } from "react-icons/fa6";

interface Props {
  recapId: string;
}

type DownloadType = "png" | "pdf" | null;

export default function GithubSharePanel({ recapId }: Props) {
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState<DownloadType>(null);

  const recapUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/github/recap-${recapId}/view`
      : "";

  const shareText =
    "Here's my GitHub year in review! Take a look at my coding journey with Recaply.";

  const getShareMessage = () => `${shareText}\n\n${recapUrl}`;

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
    return Array.from(
      document.querySelectorAll<HTMLElement>("[data-export-card]")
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
      backgroundColor: "#ffffff",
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
    const message = getShareMessage();

    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy your recap message:", message);
    }
  }

  async function nativeShare() {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "My GitHub Year in Review",
          text: shareText,
          url: recapUrl,
        });
      } catch {
        // User cancelled sharing.
      }
    } else {
      await copyLink();
    }
  }

  function openShare(url: string) {
    window.open(url, "_blank", "noopener,noreferrer");
  }

  async function downloadPNG() {
    try {
      setDownloading("png");

      await waitForAssets();

      const cards = getExportCards();

      if (cards.length !== 5) {
        throw new Error(`Expected 5 export cards, found ${cards.length}.`);
      }

      for (let index = 0; index < cards.length; index++) {
        const dataUrl = await captureCard(cards[index]);

        downloadDataUrl(
          dataUrl,
          `recaply-github-${recapId}-card-${index + 1}.png`
        );

        await delay(350);
      }
    } catch (error) {
      console.error("PNG export failed:", error);
      alert("Couldn't download all recap images. Please try again.");
    } finally {
      setDownloading(null);
    }
  }

  async function downloadPDF() {
    try {
      setDownloading("pdf");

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
        const card = cards[index];

        if (
          card.offsetWidth !== pageWidth ||
          card.offsetHeight !== pageHeight
        ) {
          throw new Error("All export cards must have the same dimensions.");
        }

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

      pdf.save(`recaply-github-${recapId}.pdf`);
    } catch (error) {
      console.error("PDF export failed:", error);
      alert("Couldn't download the PDF. Please try again.");
    } finally {
      setDownloading(null);
    }
  }

  async function shareOnLinkedIn() {
    try {
      openShare(
        `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
          recapUrl
        )}`
      );

    } catch {
      openShare(
        `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
          recapUrl
        )}`
      );
    }
  }

  return (
    <section className="github-share-panel">
      <h2>A year worth sharing.</h2>

      <div className="share-section">
        <span className="share-section-label">YOUR RECAP LINK</span>

        <button type="button" className="share-copy-button" onClick={copyLink}>
          {copied ? <FiCheck /> : <FiCopy />}
          {copied ? "Link copied!" : "Copy recap link"}
        </button>
      </div>

      <div className="share-export-section">
        <div className="share-download-actions">
          <button
            type="button"
            className="share-download-button"
            onClick={downloadPNG}
            disabled={downloading !== null}
          >
            <span className="download-icon">
              <FiImage />
            </span>

            <span className="download-copy">
              <strong>
                {downloading === "png"
                  ? "Preparing images..."
                  : "Download PNGs"}
              </strong>
              <small>All 5 recap cards as images</small>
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
                {downloading === "pdf" ? "Preparing PDF..." : "Download PDF"}
              </strong>
              <small>All 5 cards in a 5-page document</small>
            </span>

            <FiDownload className="download-arrow" />
          </button>
        </div>
      </div>

      <div className="share-social-section">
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
            onClick={shareOnLinkedIn}
            aria-label="Share on LinkedIn"
            title="Share on LinkedIn"
          >
            <FaLinkedinIn />
          </button>

          <button
            type="button"
            className="social-button social-whatsapp"
            onClick={() => {
              const message = getShareMessage();

              const params = new URLSearchParams({
                text: message,
              });

              openShare(`https://api.whatsapp.com/send?${params.toString()}`);
            }}
            aria-label="Share on WhatsApp"
            title="Share on WhatsApp"
          >
            <FaWhatsapp />
          </button>
        </div>
      </div>

      <button
        type="button"
        className="share-native-button"
        onClick={nativeShare}
      >
        <FiShare2 />
        Share recap
      </button>

      <div className="share-panel-note">
        <FiExternalLink />
        <span>Your recap has its own shareable link.</span>
      </div>

      <div className="share-panel-bottom-decoration" aria-hidden="true">
        ❄　✳　❄
      </div>
    </section>
  );
}
