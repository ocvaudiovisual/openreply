import Link from "next/link";

interface LegalShellProps {
  title: string;
  description: string;
  updatedAt: string;
  children: React.ReactNode;
}

export const CONTATO = "felipe021968@hotmail.com";

export default function LegalShell({
  title,
  description,
  updatedAt,
  children,
}: LegalShellProps) {
  return (
    <main className="mx-auto max-w-2xl px-6 py-14 text-foreground">
      <Link href="/" className="foda text-2xl" aria-label="ChatFoda">
        <em>Chat</em>
        <b>Foda</b>
      </Link>
      <p className="mt-12 font-mono text-xs uppercase tracking-wide text-muted">
        Atualizado em {updatedAt}
      </p>
      <h1 className="titulo-site mt-3 text-4xl font-extrabold">{title}</h1>
      <p className="mt-4 text-muted">{description}</p>
      <div className="mt-10 space-y-8 leading-relaxed [&_h2]:text-lg [&_h2]:font-bold [&_li]:mt-1 [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5">
        {children}
      </div>
      <footer className="mt-16 border-t border-border pt-6 text-sm text-muted">
        <nav className="flex flex-wrap gap-x-5 gap-y-2">
          <Link href="/privacy">Política de Privacidade</Link>
          <Link href="/terms">Termos de Uso</Link>
          <Link href="/data-deletion">Exclusão de dados</Link>
        </nav>
        <p className="mt-3">
          ChatFoda · Felipe Almeida ·{" "}
          <a href={`mailto:${CONTATO}`}>{CONTATO}</a>
        </p>
      </footer>
    </main>
  );
}
