# Sistema de Gestão de Filas - Laboratório

Projeto desenvolvido em **Ionic + Angular** para o controle de fluxo de pacientes em um laboratório médico, atendendo aos requisitos de emissão de senhas, painel de chamadas e controle de guichê.

## Regras de Negócio Implementadas
* **Emissão de Senhas:** Formato `YYMMDD-PPSQ` (Ex: 260531-SP01).
* **Priorização:** Alternância entre senhas Prioritárias (SP) e demais tipos (SG/SE).
* **Persistência:** Dados salvos no LocalStorage para evitar perda ao atualizar a página.
* **Descarte:** Simulação de 5% de não comparecimento no momento da chamada.
* **Horário de Funcionamento:** Restrição de atendimento das 07h às 17h (implementado no Service).

## Demonstração do Sistema

### 1. Totem de Autoatendimento (Tab 1)
Interface para o paciente retirar sua senha de acordo com a necessidade.
![Totem](./screenshots/tab1.png)

### 2. Painel de Chamadas (Tab 2)
Exibição em tempo real das últimas 5 senhas chamadas e o guichê correspondente.
![Painel](./screenshots/tab2.png)

### 3. Controle de Guichê (Tab 3)
Interface do funcionário para realizar a chamada do próximo paciente da fila.
![Guichê](./screenshots/tab3.png)

## Tecnologias Utilizadas
* [Ionic Framework](https://ionicframework.com/)
* [Angular](https://angular.io/)
* [Capacitor](https://capacitorjs.com/)