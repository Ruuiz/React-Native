import pandas as pd
import csv
from unidecode import unidecode

abertas_csv = pd.read_csv('./NotasCompanion.csv',quoting=csv.QUOTE_NONE, sep='\t',error_bad_lines=False,skiprows=3, encoding='ISO-8859-1')
classif_csv = pd.read_csv('classEquip.csv')

abertas_csv['Ordem'] = abertas_csv['Ordem'].fillna(0)
abertas_csv['Ordem'] = abertas_csv['Ordem'].astype('int64')
abertas_csv['Ordem'] = abertas_csv['Ordem'].astype(str)
abertas_csv.fillna("", inplace=True)
        
abertas_csv = abertas_csv[['Data','Ordem','Equipam.','Denominação do objeto técnico','Descrição','Denominação executor','Tp.']]

abertas_csv = abertas_csv[abertas_csv['Tp.']=="M2"]

abertas_csv = abertas_csv.rename(columns={'Data': 'date','Equipam.': 'equipment','Ordem':'order',
                                          'Denominação do objeto técnico' : 'descriptionEquip','Descrição':'description',
                                          'Denominação executor': 'tecnico','Tp.':'tp'})

classif_csv = classif_csv.loc[:,['Equipamento','Processo']]

classif_csv = classif_csv.rename(columns={'Equipamento': 'equipment'})

abertas_csv = abertas_csv.merge(classif_csv, how = 'left', on = 'equipment')

abertas_csv['Processo'] = abertas_csv['Processo'].str.upper()
abertas_csv['equipment'] = abertas_csv['equipment'].str.upper()
abertas_csv['tecnico'] = abertas_csv['tecnico'].str.upper()

#Maquina1
abertasMaquina1_csv = abertas_csv[(abertas_csv.Processo =="Maquina1")]

comps = ['ALINHADOR', 'ALMOFADA', 'AMORTECEDOR', 'BASE TRABALHO', 'BOMBA', 'BOTOEIRA', 'BOTAO EMERGENCIA', 'BRACO ARTICULADO',
         'BUCHA', 'CABO', 'CALHA', 'CARRINHO', 'CILINDRO', 'CILINDRO HIDRAULICO', 'CILINDRO NITROGENIO', 'CILINDRO PNEUMATICO',
         'CONECTOR', 'CONECTOR ELETRICO', 'CONECTOR HIDRAULICO', 'CONECTOR PNEUMATICO', 'CONTATOR', 'CONTROLADOR FLUXO',
         'CORREIA', 'CORTINA', 'CRAVADOR', 'CREMALHEIRA', 'DISJUNTOR', 'DRIVE', 'EIXO', 'EMPURRADOR', 'ENCODER', 'ENGRENAGEM',
         'ESTEIRA', 'FIACAO', 'FILTRO', 'FUSO', 'FUSIVEL', 'GUIA', 'IHM', 'INDEX', 'LÂMPADA', 'MANCAL', 'MANGUEIRA',
         'MANGUEIRA HIDRAULICO', 'MANGUEIRA PNEUMATICO', 'MANIFOLD', 'MANOMETRO', 'MATRIZ', 'MOLA', 'MORSA', 'MOTOR',
         'MOTOREDUTOR', 'PARAFUSO', 'PATIM', 'PINO', 'PINCA', 'PISADOR', 'POLIA', 'PORCA', 'PORTA', 'PORTA CABO',
         'POTENCIOMETRO', 'PRENSA', 'PRESSOSTATO', 'PUNCAO', 'REDUTOR', 'REGULADOR', 'ROLAMENTO', 'ROLETE', 'SCANNER', 'SENSOR',
         'SERVO', 'SERVO MOTOR', 'SISTEMA VENTURI', 'SOLENOIDE', 'SUPORTE', 'TRANSDUTOR', 'TRANSMISSAO', 'TRAVAR SEGURANCA',
         'TRILHO', 'TROCADOR CALOR', 'VENTOSA', 'VALVULA HIDRAULICO', 'VALVULA PNEUMATICO', 'OLEO']


palavras_especificas = ['Braço Articulado', 'Botão de Emergência', 'Cilindro de Nitrogênio','CILINDRO HIDRÁULICO','CILINDRO PNEUMÁTICO', 'ALMOFADA  IMPACTO','BASE  TRABALHO',
                        'conector  elétrico','conector  hidráulico','conector  pneumático','controlador  fluxo','MANGUEIRA HIDRÁULICO',
                        'MANGUEIRA PNEUMÁTICO','SERVO MOTOR','SISTEMA VENTURI','TRAVAR SEGURANCA','TROCADOR CALOR',
                        'VALVULA HIDRÁULICO','VALVULA PNEUMÁTICO', 'PORTA  CABO']

def selecionar_palavra(row):
    for palavra_especifica in palavras_especificas:
        if row['description'].upper().startswith(palavra_especifica.upper()):
            return unidecode(row['description'])
    return unidecode(row['description'].split()[0].upper())

abertasMaquina1_csv['Palavra_Selecionada'] = abertasMaquina1_csv.apply(selecionar_palavra, axis=1)


# Filtrar as linhas que contêm alguma das palavras de comps ou palavras específicas
filtro = abertasMaquina1_csv['Palavra_Selecionada'].str.contains('|'.join(comps + palavras_especificas), case=False)

resultados_filtrados_Maquina1 = abertasMaquina1_csv[filtro]


#Maquina2

abertasMaquina2_csv = abertas_csv[(abertas_csv.Processo =="Maquina2")]

comps = ['ALINHADOR', 'ALMOFADA  IMPACTO', 'AMORTECEDOR', 'BASE  TRABALHO', 'BOMBA', 'BOTOEIRA', 'BOTAO  EMERGENCIA',
         'BRACO  ARTICULADO', 'BUCHA', 'CABO', 'CALHA', 'CARRINHO', 'CILINDRO',
         'CILINDRO  NITROGENIO', 'CONECTOR', 'CONECTOR  ELETRICO', 'CONECTOR  HIDRAULICO',
         'CONECTOR  PNEUMATICO', 'CONTATOR', 'CONTROLADOR  FLUXO', 'CORREIA', 'CORTINA', 'CRAVADOR', 'CREMALHEIRA',
         'DISJUNTOR', 'DRIVE', 'EIXO', 'EMPURRADOR', 'ENCODER', 'ENGRENAGEM', 'ESTEIRA', 'FIACAO', 'FILTRO', 'FUSO',
         'FUSIVEL', 'GUIA', 'GUIA  LINEAR  PATIM', 'IHM', 'INDEX', 'LAMPADA', 'MANCAL', 'MANGUEIRA',
         'MANIFOLD', 'MANOMETRO', 'MATRIZ', 'MOLA', 'MORSA', 'MOTOR', 'MOTOREDUTOR',
         'PARAFUSO', 'PINO', 'PINCA', 'PISADOR', 'POLIA', 'PORCA', 'PORTA', 'PORTA  CABO', 'POTENCIOMETRO', 'PRENSA', 
         'PRESSOSTATO', 'PUNCAO', 'REDUTOR', 'REGULADOR', 'ROLAMENTO', 'ROLETE', 'SCANNER', 'SENSOR', 'SERVO',
         'SERVO', 'SISTEMA  VENTURI', 'SOLENOIDE', 'SUPORTE', 'TRANSDUTOR', 'TRANSMISSAO', 'TRAVAR',
         'TRILHO', 'TROCADOR', 'VENTOSA', 'VALVULA']


palavras_especificas = ['Braço Articulado', 'Botão de Emergência', 'Cilindro de Nitrogênio','BASE  TRABALHO',
                        'conector  elétrico','conector  hidráulico','conector  pneumático','controlador  fluxo',
                        'GUIA  LINEAR  PATIM', 'PORTA  CABO']

def selecionar_palavra(row):
    for palavra_especifica in palavras_especificas:
        if row['description'].upper().startswith(palavra_especifica.upper()):
            return unidecode(row['description'])
    return unidecode(row['description'].split()[0].upper())

abertasMaquina2_csv['Palavra_Selecionada'] = abertasMaquina2_csv.apply(selecionar_palavra, axis=1)


# Filtrar as linhas que contêm alguma das palavras de comps ou palavras específicas
filtro = abertasMaquina2_csv['Palavra_Selecionada'].str.contains('|'.join(comps + palavras_especificas), case=False)

resultados_filtrados_Maquina2 = abertasMaquina2_csv[filtro]

#UNION ALL

resultados_filtrados = pd.concat([resultados_filtrados_Maquina2,resultados_filtrados_Maquina1],ignore_index=True)

resultados_filtrados.to_json (r'abertas.json',indent=4, orient='records')
#resultados_filtrados.to_csv(r'verific.csv')

#display(resultados_filtrados_Maquina2)
#display(resultados_filtrados_Maquina1)
#display(resultados_filtrados)
print("JSON criado")

