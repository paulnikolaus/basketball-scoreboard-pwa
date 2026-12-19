import { useEffect, useRef, useState, type FormEvent } from "react";

import { parseClockInput } from "./utils/parseClockInput";

/** Time pre-filled every time the dialog opens. */
const DEFAULT_MINUTES = "10";
const DEFAULT_SECONDS = "00";

interface SetTimeDialogProps {
  /** Called with the new game time in seconds. */
  onSubmit: (seconds: number) => void;
  /** Called when the user cancels (button, Escape key, or backdrop tap). */
  onCancel: () => void;
}

/**
 * Modal dialog with separate minute and second fields.
 *
 * Render it only while it should be open: mounting opens it and
 * resets the fields to the 10:00 default.
 */
export function SetTimeDialog({ onSubmit, onCancel }: SetTimeDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [minutes, setMinutes] = useState(DEFAULT_MINUTES);
  const [seconds, setSeconds] = useState(DEFAULT_SECONDS);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    // showModal() puts the dialog in the top layer, traps focus inside it
    // and lets the Escape key cancel it.
    dialog.showModal();
    return () => dialog.close();
  }, []);

  // Keep only digits so mobile keyboards and pasted text can't add
  // anything else.
  const digitsOnly = (value: string) => value.replace(/\D/g, "").slice(0, 2);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();

    const total = parseClockInput(minutes, seconds);
    if (total === null) {
      setError("Seconds must be between 0 and 59.");
      return;
    }

    onSubmit(total);
  };

  return (
    <dialog
      ref={dialogRef}
      className="set-time-dialog"
      aria-labelledby="set-time-title"
      onCancel={(event) => {
        // Escape key: let the parent unmount the dialog instead of
        // closing it natively.
        event.preventDefault();
        onCancel();
      }}
      onClick={(event) => {
        // A click on the dialog element itself is a click on the backdrop,
        // because the form fills the whole dialog box.
        if (event.target === event.currentTarget) onCancel();
      }}
    >
      <form onSubmit={handleSubmit}>
        <div id="set-time-title" className="section-title">
          SET TIME
        </div>

        <div className="time-inputs">
          <label>
            <span>mm</span>
            <input
              type="text"
              inputMode="numeric"
              autoComplete="off"
              maxLength={2}
              aria-label="Minutes"
              value={minutes}
              autoFocus
              onFocus={(event) => event.target.select()}
              onChange={(event) => {
                setMinutes(digitsOnly(event.target.value));
                setError(null);
              }}
            />
          </label>

          <span className="time-separator">:</span>

          <label>
            <span>ss</span>
            <input
              type="text"
              inputMode="numeric"
              autoComplete="off"
              maxLength={2}
              aria-label="Seconds"
              value={seconds}
              onFocus={(event) => event.target.select()}
              onChange={(event) => {
                setSeconds(digitsOnly(event.target.value));
                setError(null);
              }}
            />
          </label>
        </div>

        <div className="time-error" role="alert">
          {error}
        </div>

        <div className="dialog-actions">
          <button type="button" onClick={onCancel}>
            Cancel
          </button>
          <button type="submit">Set</button>
        </div>
      </form>
    </dialog>
  );
}
