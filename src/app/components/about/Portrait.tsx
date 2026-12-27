import { useRef, useState } from "react";
import { useAdminView } from "../../contexts/AdminViewContext";
import { useCMS } from "../../contexts/CMSContext";
import { uploadImage } from "../../lib/supabase";

/** The author's portrait. A signed-in admin can replace it or go back to the original. */
export function Portrait({ className = "" }: { className?: string }) {
  const { isAdminView } = useAdminView();
  const { store, setStore, removeStore } = useCMS();
  const input = useRef<HTMLInputElement>(null);
  const [failed, setFailed] = useState<string>();
  const [message, setMessage] = useState("");

  const saved = store["cmsAboutProfileImage"] as string | undefined;
  const custom = saved && saved !== "undefined" && saved !== failed ? saved : undefined;

  const replace = async (file?: File) => {
    if (!file) return;
    setMessage("Uploading");
    try {
      await setStore("cmsAboutProfileImage", await uploadImage(file, "profile/"));
      setMessage("");
    } catch {
      setMessage("The photo could not be uploaded. Please try again.");
    }
  };

  return (
    <div className={className}>
      <div className="overflow-hidden rounded-lg bg-muted aspect-[4/5]">
        <img
          src={custom ?? "/home/vibhav-kamat-960.webp"}
          srcSet={custom ? undefined : "/home/vibhav-kamat-480.webp 480w, /home/vibhav-kamat-960.webp 960w"}
          sizes="(min-width: 1280px) 480px, (min-width: 1024px) 40vw, 100vw"
          alt="Portrait of Vibhav Kamat"
          onError={() => custom && setFailed(custom)}
          className="w-full h-full object-cover object-[50%_18%] grayscale"
        />
      </div>
      {isAdminView && (
        <div className="mt-3 flex flex-wrap gap-x-5 text-[15px]">
          <input ref={input} type="file" accept="image/*" className="hidden" onChange={(e) => replace(e.target.files?.[0])} />
          <button type="button" className="underline underline-offset-4" onClick={() => input.current?.click()}>Replace photo</button>
          {custom && (
            <button type="button" className="underline underline-offset-4" onClick={() => confirm("Go back to the original photo?") && removeStore("cmsAboutProfileImage")}>
              Use the original
            </button>
          )}
          <span role="status">{message}</span>
        </div>
      )}
    </div>
  );
}
