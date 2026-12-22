import type { Metadata } from "next";
import LegalShell, { CONTATO } from "@/components/legal-shell";

export const metadata: Metadata = {
  title: "Exclusão de dados — ChatFoda",
  description: "Como pedir a exclusão dos seus dados no ChatFoda.",
};

export default function DataDeletionPage() {
  return (
    <LegalShell
      title="Exclusão de dados"
      description="Como apagar os dados guardados pelo ChatFoda, seja você dono da conta conectada ou alguém que comentou em um post."
      updatedAt="21 de dezembro de 2026"
    >
      <section>
        <h2>Se você conectou uma conta do Instagram</h2>
        <ul>
          <li>
            No painel, abra Configurações e toque em Desconectar. O token de
            acesso é apagado na hora e as campanhas param de enviar mensagens.
          </li>
          <li>
            Você também pode remover o acesso pelo próprio Instagram:
            Configurações → Apps e sites → ChatFoda → Remover.
          </li>
          <li>
            Para apagar também campanhas, histórico e registros, envie um
            e-mail para <a href={`mailto:${CONTATO}`}>{CONTATO}</a> com o
            assunto &quot;Exclusão de dados&quot; e o @ da conta.
          </li>
        </ul>
      </section>

      <section>
        <h2>Se você comentou em um post</h2>
        <p>
          Envie um e-mail para <a href={`mailto:${CONTATO}`}>{CONTATO}</a> com
          o assunto &quot;Exclusão de dados&quot; e o seu @ do Instagram, ou
          mande essa mesma mensagem pelo Direct da conta que te respondeu.
          Apagamos o seu comentário registrado, as mensagens trocadas e o seu
          identificador.
        </p>
      </section>

      <section>
        <h2>Prazo</h2>
        <p>
          Os pedidos são atendidos em até 30 dias. Podemos pedir uma
          confirmação de que você é o dono do e-mail ou do perfil antes de
          apagar. Você recebe uma resposta quando a exclusão estiver concluída.
        </p>
      </section>
    </LegalShell>
  );
}
