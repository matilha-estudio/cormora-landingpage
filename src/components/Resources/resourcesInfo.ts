import Airplane from './assets/Airplane.svg'
import Checklist from './assets/Checklist.svg'
import Funil from './assets/Funil.svg'
import Text from './assets/Text.svg'
import Tickets from './assets/Tickets.svg'
import User from './assets/User.svg'

export const resourcesInfo = [
  {
    title: 'Funil de atendimentos',
    description:
      'Gerenciamento de vendas a um relance de distância com a atualização automática dos status dos atendimentos.',
    Icon: Funil
  },
  {
    title: 'Informação \ncentralizada',
    description:
      'Armazene e acesse rapidamente todos os dados e registros que você precisa no dia-a-dia.',
    Icon: Text
  },
  {
    title: 'CRM',
    description:
      'Perfil detalhado dos clientes e histórico das vendas para uma proposta certeira e a melhor experiência de viagem.',
    Icon: User
  },
  {
    title: 'Tarefas e lembretes',
    description:
      'Adicione atividades - sugeridas ou personalizadas - para mais praticidade nos seus atendimentos.',
    Icon: Checklist
  },
  {
    title: 'Migração simples',
    description:
      'Diga adeus às planilhas: importar as informações para o Cormora é rápido e fácil.',
    Icon: Airplane
  },
  {
    title: 'Vouchers e contratos',
    description:
      'Mantenha os documentos de cada orçamento organizados para consultar ou enviar aos clientes.',
    Icon: Tickets
  }
]
