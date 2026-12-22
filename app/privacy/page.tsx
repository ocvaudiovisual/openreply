import type { Metadata } from "next";
import LegalShell, { CONTATO } from "@/components/legal-shell";

export const metadata: Metadata = {
  title: "Política de Privacidade — ChatFoda",
  description:
    "Como o ChatFoda trata os dados da conta do Instagram conectada e das pessoas que comentam nos posts.",
};

export default function PrivacyPage() {
  return (
    <LegalShell
      title="Política de Privacidade"
      description="O ChatFoda é a ferramenta de Felipe Almeida (@felipealmeidavb) para responder automaticamente, por mensagem direta e no próprio comentário, as pessoas que comentam uma palavra-chave nos posts e reels da conta conectada."
      updatedAt="21 de dezembro de 2026"
    >
      <section>
        <h2>Quem é o responsável</h2>
        <p>
          Felipe Almeida, operador do ChatFoda, é o responsável pelo tratamento
          dos dados descritos aqui. Contato:{" "}
          <a href={`mailto:${CONTATO}`}>{CONTATO}</a>.
        </p>
      </section>

      <section>
        <h2>Dados que coletamos</h2>
        <ul>
          <li>
            Da conta que usa o painel: e-mail de acesso e nome.
          </li>
          <li>
            Da conta do Instagram conectada: identificador, nome de usuário e o
            token de acesso concedido pela Meta, guardado criptografado
            (AES-256-GCM).
          </li>
          <li>
            De quem comenta nos posts da conta conectada: identificador e nome
            de usuário no Instagram, texto do comentário e as mensagens trocadas
            com a conta conectada pelo Direct.
          </li>
          <li>
            Registros técnicos: eventos de webhook recebidos da Meta e o
            histórico de mensagens enviadas, com data e resultado.
          </li>
        </ul>
        <p>
          Não pedimos senha do Instagram e não coletamos dados de pessoas que
          não interagiram com a conta conectada.
        </p>
      </section>

      <section>
        <h2>Para que usamos</h2>
        <ul>
          <li>
            Responder quem comentou a palavra-chave com a mensagem direta e a
            resposta pública configuradas pelo dono da conta.
          </li>
          <li>
            Verificar, depois que a pessoa toca no botão ou responde a mensagem,
            se ela segue a conta, quando a campanha exige isso.
          </li>
          <li>
            Evitar mensagens repetidas e respeitar os limites da Meta.
          </li>
          <li>Mostrar ao dono da conta o histórico e os resultados das campanhas.</li>
        </ul>
        <p>
          Os dados não são vendidos, não são usados para anúncios e não são
          compartilhados com terceiros além dos serviços que hospedam o
          ChatFoda.
        </p>
      </section>

      <section>
        <h2>Onde os dados ficam</h2>
        <p>
          O ChatFoda funciona em serviços de hospedagem contratados: Vercel
          (site e painel), Railway (banco de dados e fila de envio) e Resend
          (e-mail de acesso). Esses serviços podem guardar os dados fora do
          Brasil, sempre com acesso restrito ao operador.
        </p>
      </section>

      <section>
        <h2>Por quanto tempo</h2>
        <p>
          Guardamos os dados enquanto a conta do Instagram estiver conectada e
          as campanhas existirem. Ao desconectar a conta, o token é apagado na
          hora. Os demais dados são apagados em até 30 dias depois de um pedido
          de exclusão.
        </p>
      </section>

      <section>
        <h2>Seus direitos</h2>
        <p>
          Pela Lei Geral de Proteção de Dados (LGPD), você pode pedir acesso,
          correção ou exclusão dos seus dados, inclusive se você só comentou
          em um post. Veja como na página de{" "}
          <a href="/data-deletion">exclusão de dados</a> ou escreva para{" "}
          <a href={`mailto:${CONTATO}`}>{CONTATO}</a>.
        </p>
      </section>
    </LegalShell>
  );
}
