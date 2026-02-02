# UTrip-App

**Gerenciamento de linhas universitárias**

---

## 🔹 Descrição do Projeto
O **UTrip-App** é um aplicativo mobile desenvolvido em **React Native (Expo)** com **backend em Spring Boot**, que permite aos usuários visualizar e selecionar rotas universitárias de forma prática e interativa.  
O projeto integra mapas, localização do usuário e rotas dinâmicas para facilitar o transporte para faculdades da cidade de Sete Lagoas.

---

## 🔹 Funcionalidades Implementadas

### Backend (Spring Boot)
- Endpoint `/auth/register` → Cadastro de usuário.  
- Endpoint `/auth/login` → Login de usuário.  
- Entidade `User` com campos: `name`, `email` e `password`.  
- Autenticação básica funcionando (testes end-to-end com frontend).

### Frontend (React Native / Expo)
- Tela de **Login** (`index.tsx`).  
- Tela de **Cadastro** (`register.tsx`).  
- Tela de **Recuperação de Senha** (`forgotPassword.tsx`).  
- Tela **HomeMap** (`HomeMap.tsx`) → Mapa interativo com localização do usuário via `expo-location`.  
- Tela **Seleção de Rotas** (`selecaoRota.tsx`) → Rotas para faculdades UNA, UNIFEM, Athenas e Facsete.  
- Mapas interativos com **react-native-maps**.  
- Estrutura organizada: `app/`, `screens/`, `components/`, `data/rotas.ts`.

---


---

## 🔹 Próximos Passos / Pendências

- Centralizar o mapa no **usuário** ou no **início da rota**.  
- Calcular distâncias entre pontos de partida e destino.  
- Mostrar informações detalhadas da rota (tempo estimado, distância).  
- Implementar verificação de **token JWT** para rotas privadas (backend).  
- Sincronizar dados de rotas do backend para frontend dinamicamente (atualmente estático).  
- Melhorar UX/UI (indicadores de rota, animações e feedback visual).
- Corrigir a localização das universidades (Apenas as duas primeiras estão corretas).
- Tentar **pegar a localização do ônibus em tempo real**.

---

## 🔹 Tecnologias Utilizadas

- **Frontend:** React Native, Expo, react-native-maps, expo-location.  
- **Backend:** Java, Spring Boot.  
- **Banco de Dados:** MySQL ou outro relacional.  
- **Controle de Versão:** GitHub.

---

## ⚠️ Status do Projeto
Este projeto ainda está **em desenvolvimento**. Algumas funcionalidades estão implementadas, enquanto outras estão em planejamento ou aguardando integração.

---

## 🔹 Contato
Para dúvidas ou contribuições:  
**Email:** marcopaulosrodrigues04@gmail.com
**Linkedin:** https://www.linkedin.com/in/marcopaulosoaresrodrigues/
**WatsApp/celular** (31) 99803-8187



