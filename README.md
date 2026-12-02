# Sistema Avalia Profissão

Aplicação web simples para ajudar na comparação entre duas possibilidades profissionais:
**Professor** e **Desenvolvedor (Dev)**.

O usuário responde nove perguntas sobre localização, rotina, estabilidade, renda,
preferências pessoais e planos futuros. Ao enviar o formulário, a aplicação apresenta
uma pontuação comparativa e indica o caminho com maior pontuação.

> Este projeto é uma ferramenta de apoio à reflexão profissional e não substitui
> orientação de carreira ou decisões feitas por um profissional especializado.

## Funcionalidades

- Formulário com nove perguntas de escolha única
- Validação que exige o preenchimento de todas as perguntas antes do envio
- Comparação automática entre as opções Professor e Dev
- Resultado e resumo das regras de pontuação exibidos diretamente na página
- Layout responsivo para telas menores
- Totalmente executado no navegador, sem backend ou banco de dados

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript

Não há dependências externas, framework ou processo de build.

## Como executar

### Opção 1: abrir diretamente

1. Baixe ou clone o repositório.
2. Abra o arquivo `index.html` em um navegador moderno.

### Opção 2: usar um servidor local

Com Python instalado:

```bash
python -m http.server 8000
```

Acesse `http://localhost:8000` no navegador.

## Como funciona a avaliação

Cada pergunta possui opções numeradas (Respostas) de `1` a `4`.

- Resposta `1`: soma um ponto para **Professor**
- Respostas `2` e `3`: somam um ponto para **Dev**
- Resposta `4`: soma um ponto para **Professor** e um ponto para **Dev**
- Valor vazio: não soma pontos; na interface, porém, todas as perguntas são obrigatórias

Depois das respostas, a aplicação apresenta um dos resultados:

- Empate, quando os dois contadores são iguais
- Escolha vencedora para Professor, quando Professor possui pelo menos sete pontos
  e está à frente
- Escolha vencedora para Dev, quando Dev possui pelo menos sete pontos e está à frente
- Equilíbrio, quando nenhuma condição anterior é atendida
- Também é exibido um resumo textual de como as alternativas pontuam

As regras de pontuação estão implementadas em `script.js`.

## Estrutura do projeto

```text
.
├── index.html      # Estrutura do formulário e área de resultados
├── style.css       # Estilos e responsividade
├── script.js       # Lógica principal da avaliação
├── tentativa1.js   # Versão anterior da lógica por eventos
├── tentativa2.js   # Versão anterior da lógica de formulário
└── README.md       # Documentação do projeto
```

Os arquivos `tentativa1.js` e `tentativa2.js` são versões de desenvolvimento anteriores
e não são carregados pelo `index.html`. A aplicação ativa utiliza somente `script.js`.

## Fotos do sistema em operação

<img width="1366" height="699" alt="1" src="img/1.jpg" />

<img width="1366" height="727" alt="2" src="img/2.jpg" />

<img width="1366" height="725" alt="3" src="img/3.jpg" />

## Autor
Sander Gustavo Piva

