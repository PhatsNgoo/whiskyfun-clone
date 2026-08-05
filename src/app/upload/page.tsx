import { SiteShell } from "@/components/site-shell";
import { UploadForm } from "@/components/upload-form";

export default function UploadPage() {
  return (
    <SiteShell activePath="/upload" pageClass="page">
      <main id="main" className="site-main">
        <UploadForm />
      </main>
    </SiteShell>
  );
}
