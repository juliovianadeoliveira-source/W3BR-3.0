# W3BR 3.0

Painel administrativo responsivo em português, construído com React, TypeScript e Vite.

## Executar localmente

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Estado atual

Esta primeira entrega contém a interface inicial do painel, navegação lateral, indicadores, pesquisa de contas e formulário local de cadastro. Os registros de demonstração são mantidos apenas no estado do navegador e não representam usuários reais.

## Antes de produção

- Configurar autenticação segura e recuperação de acesso.
- Integrar banco de dados e políticas de autorização por hierarquia.
- Implementar gestão de administradores, revendedores, subrevendedores, usuários e testes no backend.
- Configurar integrações de pagamentos, servidores CSP, e-mail e SMS.
- Adicionar auditoria, logs, validação de servidor e testes automatizados.
- Nunca armazenar senhas em texto puro ou expor chaves privilegiadas no frontend.
