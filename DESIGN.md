# Infolinx: contrato de direção (redesign comercial, 27/10/2026)

Pedido do cliente: tirar valores ("Solicite a cotação"), serviços em destaque e mais para cima, site mais comercial,
"fale com um consultor" para humanizar, fundo menos branco. Referências: proativainfo.com.br e linkitabira.com.br.
Blog fica para depois (será feito no Blogger).

## Leitura do negócio
1. Mecanismo: gestão completa do parque tecnológico por item (contrato anual) + especialização Lenovo (vende, integra e mantém).
2. Cena: gestor/administrativo de PME no desktop do escritório, comparando quem assume o suporte de TI.
3. 1ª tela: deixar claro o que a Infolinx faz e oferecer duas ações: falar com um consultor (WhatsApp) e montar cotação.

## Contrato
- Mundo: central de atendimento de TI / ordem de cotação (itens do parque, quantidade, pedido).
- Dials: variância 6, movimento 4, densidade 5.
- Cor: Committed. Azul da marca #0066CC como ação; capítulos navy (#0B2142) alternando com canvas azulado (#E9EFF6). Sem branco puro como fundo de página.
- Fontes: Archivo 400-800 (Google Fonts).
- Raio: 14px em cards e painéis, pílula (999px) só em botões e abas.
- Nav: faixa fina de contato (navy) + barra branca (a logo tem fundo branco e não é recolorida).
- Hero: foto full-bleed com overlay navy, título à esquerda, 2 CTAs. Altura reduzida para os serviços subirem.
- 4 componentes-assinatura: bento de serviços com fotos (8 itens), marquee de parceiros, montador de cotação com abas (18 itens, sem preço), faixa "fale com um consultor" com foto.
- 2 movimentos: float-up escalonado no bento; reveal por clip-path na foto do consultor.
- Fechamento: faixa azul "Solicite a cotação" + rodapé navy.

## Wireframe
```
[faixa navy: telefone · e-mail · horário ............ Sou cliente]
[logo | Serviços Cotação Sobre Galeria Contato | Falar com um consultor]
+----------------------------------------------------------+
| FOTO full-bleed (navy overlay)                           |
| Título 2 linhas / sub / [Consultor] [Montar cotação]     |
+----------------------------------------------------------+
SERVIÇOS (canvas)  título + sub
[ Suporte (foto)  ][ Gerenc. ativos (foto)  ]
[                 ][ Rede (foto) ][ Licenças]
[Equip.][Controle acesso][Delivery][PCs Gamer]
PARCEIROS marquee (branco)
COTAÇÃO (navy): texto + regras | abas Equip/Rede/M365 -> linhas com qtd + Adicionar
SOBRE (canvas): citação filosofia grande | missão/visão | bloco Lenovo
GALERIA: trilho horizontal + lightbox
CONSULTOR (sky): foto 5 | texto 7 + WhatsApp/e-mail/horário
FAIXA azul: Solicite a cotação
RODAPÉ navy
```

## Rodada 2 (27/10): mais próximo das referências
- Menu "Serviços" com dropdown dos 8 serviços (como a Proativa).
- "Por que escolher a Infolinx": grade 4x2 sem gap (linha de 1px), 8 diferenciais tirados do próprio site (equivale aos "Motivos" da Proativa e aos "Diferenciais" da Link).
- "Como funciona": 4 passos com linha ligando (equivale ao processo da Link), texto baseado em "Como funciona nossa prestação de serviços".
- Fechamento virou formulário (nome, empresa, telefone, serviço, mensagem) que monta a mensagem e abre o WhatsApp.
- Ordem final: hero, serviços, parceiros, diferenciais, cotação, como funciona, sobre, galeria, consultor, formulário, rodapé.
- Sem dados reais ainda (não inventar): avaliações do Google, números, logos/cases de clientes, foto da equipe, cidade do endereço.
