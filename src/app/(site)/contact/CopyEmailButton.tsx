"use client";

import { useState } from "react";

export default function CopyEmailButton() {
  const [status, setStatus] = useState("");

  async function handleClick() {
    const address = "admin@safetconsultancy.co.uk";
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(address);
        setStatus("Address copied.");
      } catch {
        setStatus("Copy was blocked. The address is shown above.");
      }
    } else {
      setStatus("Copy is not available here. The address is shown above.");
    }
  }

  return (
    <>
      <button className="btn btn-ghost" type="button" onClick={handleClick}>
        Copy address
      </button>
      {status && (
        <p className="copy-status" role="status" aria-live="polite" style={{marginTop: 0}}>
          {status}
        </p>
      )}
    </>
  );
}
