# React VLibras Plugin

**React VLibras Plugin** integra o widget de acessibilidade VLibras em aplicações React, traduzindo conteúdo para Língua Brasileira de Sinais (Libras).

## Instalação

Instale com npm:

```bash
npm install react-vlibras-plugin
```

## Compatibilidade

| react-vlibras-plugin | React |
| --- | --- |
| 0.2.x | 18.x / 19.x |
| ≤ 0.1.x | 17.x / 18.x |

Usa React 17? Instale a versão anterior: `npm install react-vlibras-plugin@0.1.3`.

Para desenvolver neste repositório é necessário Node.js `^22.22.3 || ^24.15.0`.

## Uso

### 1. Importe o Componente

```javascript
import ReactVLibras from 'react-vlibras-plugin';
```

### 2. Adicione o Componente ao JSX

```jsx
<ReactVLibras />
```

### Propriedades

- **`position`**: Posição do widget (`left`, `right`, `top`, `bottom`, `bottom-left`, `top-left`, `bottom-right`, `top-right`). Padrão: `right`.

  Exemplo:
  ```jsx
  <ReactVLibras position="right" />
  ```

- **`avatar`**: Avatar do widget (`icaro`, `hosana`, `guga`, `random`). Padrão: `guga`.

  Exemplo:
  ```jsx
  <ReactVLibras avatar="guga" />
  ```

- **`opacity`**: Opacidade do widget (`0` a `1`). Padrão: `1`.

  Exemplo:
  ```jsx
  <ReactVLibras opacity={0.8} />
  ```