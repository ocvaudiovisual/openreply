import type { Metadata } from "next";
import LegalShell, { CONTATO } from "@/components/legal-shell";

export const metadata: Metadata = {
  title: "Termos de Uso — ChatFoda",
  description: "Regras de uso do ChatFoda.",
};

export default function TermsPage() {
  return (
    <LegalShell
      title="Termos de Uso"
      description="Estas regras valem para o uso do ChatFoda, ferramenta de respostas automáticas a comentários no Instagram operada por Felipe Almeida."
      updatedAt="21 de dezembro de 2026"
    >
      <section>
        <h2>Quem pode usar</h2>
        <p>
          O acesso ao painel é restrito a pessoas autorizadas pelo operador. Só
          podem ser conectadas contas profissionais do Instagram das quais a
          pessoa é dona ou que ela está autorizada a gerenciar.
        </p>
      </section>

      <section>
        <h2>Como funciona</h2>
        <p>
          Quando alguém comenta uma palavra-chave em um post da conta conectada,
          o ChatFoda envia uma mensagem direta a essa pessoa e responde o
          comentário. Só respondemos quem comentou; nunca enviamos mensagens a
          quem não interagiu com a conta.
        </p>
      </section>

      <section>
        <h2>Responsabilidades</h2>
        <ul>
          <li>
            O dono da conta é responsável pelas mensagens, links e palavras-chave
            que configura.
          </li>
          <li>
            O uso deve seguir os Termos da Plataforma da Meta, as Diretrizes da
            Comunidade do Instagram e a legislação brasileira.
          </li>
          <li>
            É proibido usar o ChatFoda para spam, golpes, conteúdo enganoso ou
            para coletar dados de terceiros.
          </li>
        </ul>
      </section>

      <section>
        <h2>Disponibilidade</h2>
        <p>
          O envio depende da API do Instagram e dos limites definidos pela Meta.
          Mensagens podem atrasar ou não ser enviadas quando a Meta recusar o
          envio. O serviço é oferecido como está, sem garantia de
          disponibilidade contínua.
        </p>
      </section>

      <section>
        <h2>Encerramento</h2>
        <p>
          Você pode desconectar o Instagram a qualquer momento. O operador pode
          suspender o acesso em caso de uso indevido.
        </p>
      </section>

      <section>
        <h2>Contato</h2>
        <p>
          Dúvidas sobre estes termos:{" "}
          <a href={`mailto:${CONTATO}`}>{CONTATO}</a>.
        </p>
      </section>
    </LegalShell>
  );
}
