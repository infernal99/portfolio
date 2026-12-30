"use client";

import { useActionState, useId } from "react";
import { useFormStatus } from "react-dom";
import { sendContact, type ContactState } from "@/app/actions";
import { useLang } from "@/components/lang-provider";
import { PROFILE } from "@/lib/content";

const INITIAL: ContactState = { code: null };

export function ContactForm() {
  const { t } = useLang();
  const copy = t.contact.form;
  const [state, action] = useActionState(sendContact, INITIAL);
  const ids = useId();

  const sent = state.code === "ok";
  const error = state.code && state.code !== "ok" ? state.code : null;
  // Si el envío falla o no está configurado, el visitante no se queda sin
  // salida: se le ofrece el correo directo en el mismo sitio.
  const offerFallback =
    error === "not_configured" || error === "send_failed";

  const field =
    "mt-1.5 w-full border-2 border-black bg-white px-4 py-3 text-black";

  return (
    <div>
      <p className="text-lg">{copy.intro}</p>

      <form action={action} className="mt-6">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor={`${ids}-name`} className="font-bold">
              {copy.name}
            </label>
            <input
              id={`${ids}-name`}
              name="name"
              type="text"
              required
              maxLength={100}
              autoComplete="name"
              className={field}
            />
          </div>
          <div>
            <label htmlFor={`${ids}-email`} className="font-bold">
              {copy.email}
            </label>
            <input
              id={`${ids}-email`}
              name="email"
              type="email"
              required
              maxLength={200}
              autoComplete="email"
              className={field}
            />
          </div>
        </div>

        <div className="mt-5">
          <label htmlFor={`${ids}-message`} className="font-bold">
            {copy.message}
          </label>
          <textarea
            id={`${ids}-message`}
            name="message"
            required
            minLength={10}
            maxLength={4000}
            rows={5}
            className={`${field} resize-y`}
          />
        </div>

        {/* Campo trampa para bots. Fuera de la vista y fuera del foco, nunca
            oculto con display:none: eso lo delata. */}
        <div aria-hidden="true" className="absolute left-[-9999px] opacity-0">
          <label htmlFor={`${ids}-company`}>Company</label>
          <input
            id={`${ids}-company`}
            name="company"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <SubmitButton label={copy.send} pending={copy.sending} />

          {/* aria-live: quien use lector de pantalla se entera del resultado
              sin tener que ir a buscarlo. */}
          <p aria-live="polite">
            {sent && <span className="font-bold">{copy.ok}</span>}
            {error && (
              <span className="font-bold">
                {copy.errors[error]}
                {offerFallback && (
                  <>
                    {" "}
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="underline underline-offset-4"
                    >
                      {PROFILE.email}
                    </a>
                  </>
                )}
              </span>
            )}
          </p>
        </div>
      </form>
    </div>
  );
}

function SubmitButton({ label, pending }: { label: string; pending: string }) {
  const status = useFormStatus();

  return (
    <button
      type="submit"
      disabled={status.pending}
      className="cursor-pointer bg-black px-7 py-4 font-bold text-white disabled:opacity-60"
    >
      {status.pending ? pending : label}
    </button>
  );
}
