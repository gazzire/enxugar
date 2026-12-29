# enxugar

[English](README.md) | **Português**

Veja quais servidores MCP, plugins e skills você instalou no Claude Code e não usa.

Ele só lê arquivos do computador. Não muda nada, não usa internet e não chama IA.

## Como usar

Precisa de Node 18 ou mais novo.

```sh
git clone https://github.com/gazzire/enxugar.git
cd enxugar
node enxugar.mjs
```

```sh
node enxugar.mjs --days 90 caminho/do/projeto
node enxugar.mjs --lang pt
```

## O que aparece

```
## Skills (2)
usado      4x  escrever-textos
PARADO     0x  ajudante-antigo
```

## Limites

- Só funciona com o Claude Code.
- Conta apenas o histórico guardado neste computador.
- Plugins com hooks rodam sozinhos, então não dá para medir o uso.
- Conectores da conta e plugins sincronizados nunca usados podem não aparecer.
- PARADO é uma pista, não uma sentença. Confira antes de desligar.

O Claude Code também tem relatórios próprios para isso (`/skill-doctor`, `/doctor`). Este é uma opção pequena, só de leitura, que dá para ler em poucos minutos.

## Testes

```sh
node --test
```

[Licença MIT](LICENSE)
