# ==========================================
# SISTEMA DE GERENCIAMENTO - FUNILARIA DO JOSÉ
# CORRIGIDO: Editar, Excluir, Validação, Erros e Integração
# ==========================================
import os
import re
import json
import sqlite3

# Limpa a tela - funciona no Windows e no Linux
os.system("cls" if os.name == "nt" else "clear")

# Banco igual ao da web - mesmo arquivo, mesmos registros
# Isso faz a integração que seu amigo pediu:
# O que cadastra aqui, a web consegue ler depois
BANCO = "funilaria.db"

def conectar():
    conn = sqlite3.connect(BANCO)
    conn.execute("""
        CREATE TABLE IF NOT EXISTS orcamentos (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nome TEXT NOT NULL,
            telefone TEXT NOT NULL,
            carro TEXT NOT NULL,
            placa TEXT NOT NULL UNIQUE,
            servico TEXT NOT NULL,
            preco REAL NOT NULL,
            forma TEXT NOT NULL,
            parcelas INTEGER DEFAULT 1
        )
    """)
    conn.commit()
    return conn

def validar_placa(placa):
    # Aceita ABC1234 ou ABC1D23
    placa = placa.upper().replace("-", "").replace(" ", "")
    return re.match(r"^[A-Z]{3}[0-9][A-Z0-9][0-9]{2}$", placa) is not None

def validar_telefone(tel):
    # Só números, tem que ter 10 ou 11 dígitos
    numeros = re.sub(r"\D", "", tel)
    return len(numeros) >= 10 and len(numeros) <= 11

def escolher_servico():
    print("\nServiços:")
    print("1 - Pintura")
    print("2 - Funilaria")
    print("3 - Polimento")
    print("4 - Martelinho de ouro")
    opcao = input("Escolha o serviço: ")

    match opcao:
        case "1":
            servico = "Pintura"
            print("\n=== O que deseja pintar? ===")
            print("1 - Capô - R$ 500")
            print("2 - Portas - R$ 800")
            print("3 - Teto - R$ 700")
            print("4 - Para-choque - R$ 400")
            print("5 - Carro inteiro - R$ 3.500")
            escolha = input("Escolha: ")
            match escolha:
                case "1": detalhe, preco = "Capô", 500
                case "2": detalhe, preco = "Portas", 800
                case "3": detalhe, preco = "Teto", 700
                case "4": detalhe, preco = "Para-choque", 400
                case "5": detalhe, preco = "Carro inteiro", 3500
                case _: print("Opção inválida!"); return None, None
        case "2":
            servico = "Funilaria"
            print("\n=== Qual reparo deseja fazer? ===")
            print("1 - Amassados - R$ 300")
            print("2 - Portas - R$ 600")
            print("3 - Capô - R$ 500")
            print("4 - Teto - R$ 700")
            print("5 - Lateral - R$ 600")
            escolha = input("Escolha: ")
            match escolha:
                case "1": detalhe, preco = "Amassados", 300
                case "2": detalhe, preco = "Portas", 600
                case "3": detalhe, preco = "Capô", 500
                case "4": detalhe, preco = "Teto", 700
                case "5": detalhe, preco = "Lateral", 600
                case _: print("Opção inválida!"); return None, None
        case "3":
            servico = "Polimento"
            print("\n=== Tipo de polimento === ")
            print("1 - Polimento simples - R$ 150")
            print("2 - Polimento comercial - R$ 300")
            print("3 - Polimento técnico - R$ 500")
            escolha = input("Escolha: ")
            match escolha:
                case "1": detalhe, preco = "Polimento simples", 150
                case "2": detalhe, preco = "Polimento comercial", 300
                case "3": detalhe, preco = "Polimento técnico", 500
                case _: print("Opção inválida!"); return None, None
        case "4":
            servico = "Martelinho de ouro"
            print("\n=== Onde deseja o reparo? ===")
            print("1 - Portas - R$ 250")
            print("2 - Capô - R$ 300")
            print("3 - Teto - R$ 400")
            print("4 - Lateral - R$ 350")
            escolha = input("Escolha: ")
            match escolha:
                case "1": detalhe, preco = "Portas", 250
                case "2": detalhe, preco = "Capô", 300
                case "3": detalhe, preco = "Teto", 400
                case "4": detalhe, preco = "Lateral", 350
                case _: print("Opção inválida!"); return None, None
        case _:
            print("Opção inválida!")
            return None, None

    return servico + " - " + detalhe, preco

def escolher_pagamento(preco):
    print("\n=== ÁREA DE PAGAMENTO ===")
    print("Valor total: R$", preco)
    print("\nFormas de pagamento:")
    print("1 - Débito")
    print("2 - Crédito à vista")
    print("3 - Crédito parcelado")
    print("4 - Pix")
    pagamento = input("Escolha a forma de pagamento: ")
    parcelas = 1

    match pagamento:
        case "1": forma = "Cartão de débito"
        case "2": forma = "Crédito à vista"
        case "3":
            forma = "Crédito parcelado"
            print("\nParcelas disponíveis: 2, 3, 4, 5, 6 - Sem juros")
            p = input("Escolha a quantidade de parcelas: ")
            if p not in ["2","3","4","5","6"]:
                print("Quantidade de parcelas inválida!")
                return None, None
            parcelas = int(p)
        case "4": forma = "Pix"
        case _:
            print("Forma de pagamento inválida!")
            return None, None
    return forma, parcelas

def cadastrar():
    try:
        print("\n===== Cadastro de serviço =====")
        nome = input("Nome do cliente: ").strip()
        if not nome:
            print("Erro: Nome não pode ficar vazio!")
            return
        telefone = input("Telefone: ").strip()
        if not validar_telefone(telefone):
            print("Erro: Telefone inválido! Digite com DDD, ex: 47999999999")
            return
        carro = input("Modelo do carro: ").strip()
        if not carro:
            print("Erro: Modelo do carro não pode ficar vazio!")
            return
        placa = input("Placa do carro: ").strip().upper()
        if not validar_placa(placa):
            print("Erro: Placa inválida! Use ABC1234 ou ABC1D23")
            return

        servico, preco = escolher_servico()
        if servico is None:
            return
        forma, parcelas = escolher_pagamento(preco)
        if forma is None:
            return

        conn = conectar()
        try:
            conn.execute("INSERT INTO orcamentos (nome, telefone, carro, placa, servico, preco, forma, parcelas) VALUES (?,?,?,?,?,?,?,?)",
                         (nome, telefone, carro, placa, servico, preco, forma, parcelas))
            conn.commit()
            print("\n===== RESUMO DO ORÇAMENTO =====")
            print("Cliente:", nome)
            print("Telefone:", telefone)
            print("Carro:", carro)
            print("Placa:", placa)
            print("Serviço:", servico)
            print("Valor total: R$", preco)
            print("Pagamento:", forma)
            if forma == "Crédito parcelado":
                print("Parcelas:", parcelas)
                print("Valor de cada parcela: R$", round(preco / parcelas, 2))
            print("\nA funilaria do José agradece pela confiança!")
        except sqlite3.IntegrityError:
            print("Erro: Essa placa já está cadastrada!")
        finally:
            conn.close()
    except Exception as e:
        print(f"Erro ao cadastrar: {e}")

def mostrar():
    try:
        conn = conectar()
        lista = conn.execute("SELECT * FROM orcamentos").fetchall()
        conn.close()
        print("\n=== Serviços cadastrados ===")
        if not lista:
            print("Nenhum serviço encontrado.")
            return
        for item in lista:
            print("=======================")
            print(f"ID: {item[0]}")
            print("Cliente:", item[1])
            print("Telefone:", item[2])
            print("Carro:", item[3])
            print("Placa:", item[4])
            print("Serviço:", item[5])
            print("Preço: R$", item[6])
            print("Pagamento:", item[7])
            if item[7] == "Crédito parcelado":
                print("Parcelas:", item[8])
                print("Valor de cada parcela: R$", round(item[6] / item[8], 2))
    except Exception as e:
        print(f"Erro ao mostrar: {e}")

# 1. EDITAR - NÃO EXISTIA, AGORA EXISTE
def editar():
    try:
        mostrar()
        id_editar = input("\nDigite o ID para editar: ").strip()
        if not id_editar.isdigit():
            print("ID inválido!")
            return
        conn = conectar()
        dado = conn.execute("SELECT * FROM orcamentos WHERE id = ?", (id_editar,)).fetchone()
        if not dado:
            print("Orçamento não encontrado!")
            conn.close()
            return

        print(f"\nEditando: {dado[1]} - {dado[3]} - {dado[4]} (Enter para manter o mesmo)")
        novo_nome = input(f"Nome [{dado[1]}]: ").strip() or dado[1]
        novo_tel = input(f"Telefone [{dado[2]}]: ").strip() or dado[2]
        if not validar_telefone(novo_tel):
            print("Erro: Telefone inválido!")
            conn.close()
            return
        novo_carro = input(f"Carro [{dado[3]}]: ").strip() or dado[3]
        nova_placa = input(f"Placa [{dado[4]}]: ").strip().upper() or dado[4]
        if not validar_placa(nova_placa):
            print("Erro: Placa inválida!")
            conn.close()
            return

        cursor = conn.execute("UPDATE orcamentos SET nome=?, telefone=?, carro=?, placa=? WHERE id=?",
                              (novo_nome, novo_tel, novo_carro, nova_placa, id_editar))
        conn.commit()
        # Igual o rowcount que o professor pediu - só fala que editou se realmente editou
        if cursor.rowcount == 0:
            print("Nenhum registro alterado.")
        else:
            print("Orçamento editado com sucesso!")
        conn.close()
    except Exception as e:
        print(f"Erro ao editar: {e}")

# 2. EXCLUIR - NÃO EXISTIA, AGORA EXISTE
def excluir():
    try:
        mostrar()
        id_excluir = input("\nDigite o ID para excluir: ").strip()
        if not id_excluir.isdigit():
            print("ID inválido!")
            return
        confirma = input("Tem certeza? (s/n): ").lower()
        if confirma != "s":
            print("Exclusão cancelada.")
            return
        conn = conectar()
        cursor = conn.execute("DELETE FROM orcamentos WHERE id = ?", (id_excluir,))
        conn.commit()
        if cursor.rowcount == 0:
            print("Orçamento não encontrado. Nada foi excluído.")
        else:
            print("Orçamento excluído com sucesso!")
        conn.close()
    except Exception as e:
        print(f"Erro ao excluir: {e}")

# Menu principal
while True:
    try:
        print("\n=== FUNILARIA DO JOSÉ ===")
        print("1 - Cadastrar serviço")
        print("2 - Mostrar serviços")
        print("3 - Editar serviço")
        print("4 - Excluir serviço")
        print("5 - Sair")
        escolha = input("Digite uma opção: ")

        match escolha:
            case "1": cadastrar()
            case "2": mostrar()
            case "3": editar()
            case "4": excluir()
            case "5":
                print("A nossa funilaria agradece pelos serviços!")
                break
            case _: print("Esta opção não existe!")
    except Exception as e:
        print(f"Erro no menu: {e}")