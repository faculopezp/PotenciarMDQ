# Auditoría de datos faltantes

Qué falta, qué se puede recuperar con cruces exactos y qué haría falta para el resto.

## 1. Completitud por año

País:

| anio | movimientos | pct_sin_operador | pct_sin_aeronave | pct_sin_matricula | pct_sin_pasajeros | pct_sin_hora | pct_sin_od | pct_od_lad |
|---|---|---|---|---|---|---|---|---|
| 2019 | 580749 | 31.4 | 98.8 | 100.0 | 0.0 | 0.0 | 0.0 | 0.9 |
| 2020 | 212686 | 48.6 | 85.3 | 100.0 | 0.0 | 0.0 | 0.0 | 1.1 |
| 2021 | 329800 | 54.3 | 14.0 | 100.0 | 0.0 | 0.0 | 0.0 | 1.2 |
| 2022 | 477930 | 38.3 | 15.3 | 100.0 | 0.0 | 0.0 | 0.0 | 1.3 |
| 2023 | 557168 | 33.1 | 15.6 | 100.0 | 0.0 | 0.0 | 0.0 | 1.3 |
| 2024 | 578592 | 36.5 | 17.0 | 100.0 | 0.0 | 0.0 | 0.0 | 1.6 |
| 2025 | 597783 | 33.6 | 22.7 | 100.0 | 0.0 | 0.0 | 0.0 | 1.6 |
| 2026 | 463931 | 31.5 | 26.2 | 0.0 | 0.0 | 0.0 | 0.0 | 1.6 |

Foco (MDQ):

| anio | movimientos | pct_sin_operador | pct_sin_aeronave | pct_sin_matricula | pct_sin_pasajeros | pct_sin_hora | pct_sin_od | pct_od_lad |
|---|---|---|---|---|---|---|---|---|
| 2019 | 8388 | 32.1 | 15.5 | 100.0 | 0.0 | 0.0 | 0.0 | 0.2 |
| 2020 | 3022 | 50.6 | 82.4 | 100.0 | 0.0 | 0.0 | 0.0 | 0.2 |
| 2021 | 3957 | 66.0 | 15.8 | 100.0 | 0.0 | 0.0 | 0.0 | 0.9 |
| 2022 | 6387 | 49.9 | 15.1 | 100.0 | 0.0 | 0.0 | 0.0 | 0.4 |
| 2023 | 7571 | 47.2 | 19.2 | 100.0 | 0.0 | 0.0 | 0.0 | 0.4 |
| 2024 | 7530 | 48.3 | 25.2 | 100.0 | 0.0 | 0.0 | 0.0 | 0.3 |
| 2025 | 6825 | 48.4 | 18.4 | 100.0 | 0.0 | 0.0 | 0.0 | 0.4 |
| 2026 | 4878 | 47.3 | 7.0 | 0.0 | 0.0 | 0.0 | 0.0 | 2.5 |

Foco 2021+, por segmento:

| segmento | movimientos | pct_sin_operador | pct_sin_aeronave | pct_sin_pasajeros |
|---|---|---|---|---|
| linea_regular | 15850 | 0.3 | 1.7 | 0.0 |
| privado | 6637 | 91.9 | 7.5 | 0.0 |
| oficial | 6360 | 85.5 | 82.0 | 0.0 |
| taxi_aereo | 5126 | 88.4 | 6.2 | 0.0 |
| instruccion | 2676 | 89.7 | 0.2 | 0.0 |
| charter_linea | 480 | 18.3 | 49.4 | 0.0 |
| trabajo_aereo | 19 | 100.0 | 0.0 | 0.0 |

## 2A. Operador por matrícula

| ambito | faltan_con_matricula | recuperables_unanime | matricula_con_algun_dato |
|---|---|---|---|
| MDQ | 2305 | 467 | 933 |
| resto del país | 143759 | 23198 | 48613 |

Foco, por segmento:

| segmento | faltan_con_matricula | recuperables_unanime |
|---|---|---|
| privado | 796 | 28 |
| oficial | 661 | 186 |
| taxi_aereo | 539 | 57 |
| instruccion | 303 | 193 |
| charter_linea | 4 | 2 |
| linea_regular | 2 | 1 |

Qué se recupera (foco, top 12):

| valor_recuperado | movimientos |
|---|---|
| OFICIAL INSPECTOR MARIO E. WALLACE- POLICIA DE LA PROV. DE BS AS- CIAC TIPO III | 88 |
| CENTRO DE EXTENSION PROFESIONAL AERONAUTICA PREFECTURA NAVAL ARGENTINA CEPA - CIAC TIPO I | 84 |
| FLIGHT TRAINING AMERICA- MK AEROMEDIA S.A | 65 |
| PRO FLIGHT ACADEMY SRL-CIAC TIPO III | 43 |
| JUST FLIGHT S.A. "ROYAL CLASS" | 30 |
| CWO S.A. - SUN FLIGHT- CIAC TIPO II | 29 |
| CEAP - AERO CHANNEL S.R.L- CIAC TIPO II | 15 |
| SAETA | 14 |
| PRESIDENCIA DE LA NACION | 12 |
| FLIGHT CENTER- TWR S.R.L-CIAC TIPO III | 11 |
| TWR SRL | 10 |
| RADIAL 340 S.A.S.- CIAC TIPO II | 10 |

## 2B. Aeronave por matrícula

| ambito | faltan_con_matricula | recuperables_unanime | matricula_con_algun_dato |
|---|---|---|---|
| MDQ | 343 | 0 | 0 |
| resto del país | 121025 | 0 | 0 |

Foco, por segmento:

| segmento | faltan_con_matricula | recuperables_unanime |
|---|---|---|
| oficial | 249 | 0 |
| privado | 48 | 0 |
| taxi_aereo | 23 | 0 |
| charter_linea | 12 | 0 |
| linea_regular | 11 | 0 |

Qué se recupera (foco, top 12):

| valor_recuperado | movimientos |
|---|---|


Comparación con la regla vigente (operador con >= 80 % de consistencia):

| operador_inferido_80 | en_foco |
|---|---|
| 56299 | 1645 |

Aeronave faltante con matrícula presente en OpenSky (registro externo):

| faltan_con_matricula | con_tipo_en_opensky | en_foco |
|---|---|---|
| 121368 | 0 | 0 |

Tipo de aeronave en tar1090-db (base comunitaria de transpondedores) contra el tipo que informa ANAC para la misma matrícula (código OACI):

| matriculas_comparables | mismo_tipo | pct_tipo | misma_familia | tipo_desconocido_en_la_base |
|---|---|---|---|---|
| 554 | 514 | 92.8 | 526 | 27 |

(Las diferencias de tipo son variantes de la misma familia: CJ1/CJ M2, Learjet 45/40/75, 182/182RG; tar1090-db solo se aplica cuando su tipo ya existe en la base.)

Completado por tar1090-db (movimientos sin aeronave en ANAC):

| ambito | aeronave_modelo | movimientos |
|---|---|---|
| MDQ | Bell 407 | 2 |
| MDQ | Learjet 60 | 2 |
| resto del país | Cessna 182 | 333 |
| resto del país | Bell 407 | 328 |
| resto del país | Cessna 208B Grand Caravan | 223 |
| resto del país | Learjet 60 | 175 |
| resto del país | Cessna Citation Bravo (550B) | 28 |
| resto del país | De Havilland Canada DHC-6 Twin Otter | 4 |
| resto del país | Boeing 737-800 | 1 |

## 2C. El otro extremo del mismo vuelo (por matrícula, un solo candidato)

| ambito | movimientos_con_par_unico | operador_recuperable | aeronave_recuperable | pasajeros_recuperables | aeronave_distinta_en_cada_extremo |
|---|---|---|---|---|---|
| MDQ | 2899 | 45 | 0 | 0 | 0 |
| resto del país | 218857 | 1289 | 0 | 0 | 2 |

## 2D. Portal municipal 2015–2019 ↔ ANAC 2019 (foco)

Claves: fecha, hora local, aterrizaje/despegue, origen/destino y aerolínea.

| movimientos_anac_2019 | registros_municipales_2019 | anac_sin_aeronave | cruces_1_a_1 | aeronave_recuperable |
|---|---|---|---|---|
| 8388 | 2141 | 8388 | 1356 | 1356 |

Aeronaves recuperables, por segmento y modelo municipal:

| segmento | aeronave_municipal | movimientos |
|---|---|---|
| linea_regular | EMBRAER E-190 | 1209 |
| linea_regular | BOEING B-737 | 138 |
| charter_linea | EMBRAER E-145 | 9 |

Validación cruzada: familia de la ANAC 2019 versión anterior contra el portal municipal en los mismos vuelos (1 a 1):

| familia_previa | familia_municipal | vuelos |
|---|---|---|
| Embraer E190 | Embraer E190 | 1209 |
| Boeing 737 | Boeing 737 | 138 |

### ANAC 2019 versión anterior ↔ vigente: diagnóstico de claves

Para cada registro de la versión anterior, el de la vigente más cercano en hora (mismo día, aeropuerto, movimiento y origen/destino): diferencia en minutos y si coinciden los pasajeros.

| dif_min | registros | pax_iguales | con_aeronave |
|---|---|---|---|
| 0 | 7670 | 2194 | 6415 |
| otro | 584 | 110 | 540 |
| ±5 | 133 | 3 | 132 |
| -180 | 2 | 0 | 1 |

Registros de la versión anterior sin ningún candidato el mismo día: 

| registros_version_anterior | registros_vigente |
|---|---|
| 8389 | 8387 |

## 2E. El otro extremo del mismo vuelo sin matrícula (2019–2025)

Validación en el foco (vuelos no regulares con operador y avión informados; se esconde uno y se recupera del otro extremo):

| dato | recuperados | coinciden | pct_coinciden |
|---|---|---|---|
| aeronave | 481 | 462 | 96.0 |
| operador | 416 | 411 | 98.8 |

## 2G. Operador por la consulta de Afectación de ANAC

Validación: movimientos con operador informado por ANAC cuya matrícula figura afectada (a una sola empresa, vuelo posterior a la afectación).

| ambito | movimientos | coinciden | pct |
|---|---|---|---|
| MDQ | 2059 | 2057 | 99.9 |
| resto del país | 188012 | 187822 | 99.9 |

Desacuerdos más frecuentes (operador ANAC ≠ empresa afectada):

| operador_anac | empresa_afectada | movimientos |
|---|---|---|
| JUST FLIGHT S.A. "ROYAL CLASS" | VOLAR S.A. | 124 |
| DIGITAL AIR TAXI S.A. | FEELING AIR S.A. | 26 |
| CICA | AEROTEC ARGENTINA S.A. | 7 |
| HANGAR UNO S.A- CIAC TIPO II | HANGAR UNO S.A. | 6 |
| JUST FLIGHT S.A. "ROYAL CLASS" | PRIVATE AVIATION CONSULTING S.A. | 6 |
| SEA CO AVIATION | SERV. EMPRENDIM. AERON. S.A. (FLYZAR) | 2 |
| SERV AEREOS SUDAMERICANOS S.A. | SERV. EMPRENDIM. AERON. S.A. (FLYZAR) | 2 |
| JUST FLIGHT S.A. "ROYAL CLASS" | SERV. EMPRENDIM. AERON. S.A. (FLYZAR) | 2 |
| SERV. Y EMPRENDIMIENTOS AERONÁUTICOS S.A | SERV. EMPRENDIM. AERON. S.A. (FLYZAR) | 2 |
| INTERNATIONAL AERO | AERORUTAS S.A. DE TRANSP. AER. | 1 |

## 2F. Aeronaves del Estado: operador por prefijo de la identificación (2026)

Contrastación con los vuelos que traen operador en ANAC. Los desacuerdos son casi todos ANAC cargando "Fuerza Aérea" en aeronaves de otra fuerza (ej. 1-G-49 Huron de la Armada, PA-40 Dauphin de Prefectura, identificados en fuentes públicas).

| patron | regla | movimientos | con_operador_anac | coinciden | completados | completados_foco |
|---|---|---|---|---|---|---|
| ^(C|M|A|T|H|E|ET|F|VR|V|TC)[0-9]+$ | FUERZA AEREA ARGENTINA | 11571 | 5530 | 5485 | 6041 | 65 |
| ^PA[0-9]+$ | PREFECTURA NAVAL ARGENTINA | 1636 | 33 | 26 | 1603 | 296 |
| ^[0-9][A-Z][0-9]+$ | ARMADA ARGENTINA | 1549 | 25 | 0 | 1524 | 67 |
| ^PG[0-9]+$ | FUERZA AEREA ARGENTINA | 1253 | 206 | 205 | 1047 | 33 |
| ^AE[0-9]+$ | EJERCITO ARGENTINO | 892 | 843 | 837 | 49 | 0 |
| ^GN[0-9]+$ | GENDARMERIA NACIONAL ARGENTINA | 210 | 27 | 25 | 183 | 2 |
| ^PF[0-9]+$ | POLICIA FEDERAL ARGENTINA | 103 | 28 | 22 | 75 | 2 |

Modelo por serie con identificación pública (config/estatales.yaml → series):

| serie | aeronave_modelo | movimientos | en_foco |
|---|---|---|---|
| T94 | Embraer ERJ-140 | 564 | 94 |
| T99 | Boeing 737-700 | 468 | 88 |
| T95 | Embraer ERJ-140 | 365 | 36 |
| TC53 | Fokker F28/F100 | 337 | 42 |
| PA25 | Beechcraft King Air 350 (B300) | 288 | 10 |
| PA40 | Airbus AS365 Dauphin | 221 | 130 |
| PA41 | Airbus AS365 Dauphin | 175 | 34 |
| PA43 | Airbus AS365 Dauphin | 149 | 50 |
| PA22 | Beechcraft King Air 350 (B300) | 144 | 29 |
| TC66 | Lockheed C-130 Hercules | 123 | 4 |
| PG380 | Cessna 180 | 67 | 33 |
| TC64 | Lockheed C-130 Hercules | 64 | 2 |

## 4. Aplicado en la base (fct_movimiento)

| ambito | operador_por_matricula | operador_por_otro_extremo | operador_por_prefijo_estatal | operador_otro_extremo_sin_matricula | operador_anac_version_anterior | operador_afectacion_anac | aeronave_anac_version_anterior | aeronave_del_municipio | aeronave_por_serie_estatal | aeronave_otro_extremo_sin_matricula | aeronave_por_asientos_yvera | aeronave_por_tar1090 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| MDQ | 423 | 22 | 350 | 643 | 0 | 207 | 7079 | 9 | 552 | 6 | 0 | 4 |
| resto del país | 19777 | 511 | 6975 | 11571 | 0 | 15820 | 0 | 0 | 2413 | 244 | 0 | 1092 |

Privado en jet o turbohélice ejecutivo analizado como taxi aéreo. Evidencia en el foco: cuántos tienen operador o matrícula que también vuela como no regular.

| anio | pasan_a_taxi | con_operador_o_matricula | que_tambien_hacen_taxi |
|---|---|---|---|
| 2019 | 177 | 15 | 15 |
| 2020 | 33 | 0 | 0 |
| 2021 | 216 | 20 | 20 |
| 2022 | 420 | 39 | 39 |
| 2023 | 475 | 47 | 47 |
| 2024 | 348 | 19 | 19 |
| 2025 | 316 | 13 | 13 |
| 2026 | 255 | 255 | 252 |

Asientos: cabina publicada (config/cabinas.yaml) contra el p95 de pasajeros observados:

| aerolinea_nombre | aeronave_modelo | publicados | p95_observado | movimientos_pais | con_mas_pax_que_asientos |
|---|---|---|---|---|---|
| Aerolíneas Argentinas | Boeing 737-800 | 170.0 | 171.0 | 416350 | 30310 |
| Aerolíneas Argentinas | Embraer E190 | 96.0 | 97.0 | 391763 | 20150 |
| Flybondi | Boeing 737-800 | 189.0 | 190.0 | 172882 | 9439 |
| Aerolíneas Argentinas | Boeing 737 MAX 8 | 170.0 | 173.0 | 121154 | 9769 |
| American Jet | Embraer ERJ-145 | 50.0 | 50.0 | 5636 | 125 |
| Andes Líneas Aéreas | Boeing 737-700 | 142.0 | 142.0 | 1454 | 0 |
| Avian (Avianca Argentina) | ATR 72 | 72.0 |  | 677 | 16 |
| LADE | Embraer ERJ-140 | 44.0 |  | 271 | 0 |
| Fuerza Aérea Argentina | Embraer ERJ-140 | 44.0 |  | 28 | 0 |
| Flyest S.A. Líneas Aéreas | Bombardier CRJ200 | 50.0 |  | 13 | 0 |
| Norwegian Argentina | Boeing 737-800 | 189.0 |  | 7 | 0 |
| JetSMART | Embraer ERJ-145 | 50.0 |  | 3 | 3 |
| Aerolíneas Argentinas | Embraer ERJ-145 | 50.0 |  | 2 | 2 |
| Sin dato | Bombardier CRJ200 | 50.0 |  | 2 | 0 |
| Andes Líneas Aéreas | Embraer ERJ-145 | 50.0 |  | 2 | 1 |
| Aerovias De Mexico - Aeromexico | Embraer ERJ-145 | 50.0 |  | 1 | 0 |
| Sky Airline | Embraer ERJ-145 | 50.0 |  | 1 | 1 |
| Bocca Jorge Luis Roque | Bombardier CRJ200 | 50.0 |  | 1 | 0 |
| Flying America | Embraer ERJ-145 | 50.0 |  | 1 | 0 |

Validación: qué habría dicho la inferencia por pasajeros en los vuelos 2019 del foco cuyo avión se recuperó (ANAC versión anterior o portal municipal):

| inferida | real | vuelos | pct |
|---|---|---|---|
| ATR 42/72 | ATR 42/72 | 661 | 100.0 |
| Boeing 737 | Boeing 737 | 138 | 100.0 |
| Bombardier CRJ | Bombardier CRJ | 13 | 100.0 |
| Embraer E190 | Embraer E190 | 4083 | 98.2 |
| Embraer E190 | Boeing 737 | 76 | 1.8 |

## 5. Yvera, base agregada de frecuencias (validación y asientos)

Mismo origen (SIAC/ANAC): coincidir prueba consistencia de procesamiento, no exactitud de la carga. Vuelos y pasajeros por año contra los movimientos regulares y no regulares del foco:

| anio | vuelos_yvera | movimientos_anac | pasajeros_yvera | pasajeros_anac | asientos_yvera | asientos_estimados |
|---|---|---|---|---|---|---|
| 2019 |  | 6323 |  | 376692 |  | 515608.0 |
| 2020 |  | 1767 |  | 110828 |  | 8482.0 |
| 2021 |  | 1858 |  | 85191 |  | 115479.0 |
| 2022 |  | 3702 |  | 269660 |  | 352324.0 |
| 2023 |  | 4522 |  | 305089 |  | 400325.0 |
| 2024 |  | 4109 |  | 289341 |  | 364000.0 |
| 2025 |  | 3958 |  | 296491 |  | 344350.0 |
| 2026 |  | 2747 |  | 219211 |  | 258348.0 |

Asientos del vuelo exacto (Yvera, 1 a 1) contra la cabina publicada / p95 que se usaría sin Yvera:

| aerolinea_nombre | aeronave_modelo | vuelos | asientos_yvera | cabina_config | coinciden_con_cabina |
|---|---|---|---|---|---|


Aeronave por asientos: reglas aprendidas (operador + asientos → modelo o familia, >= 98 % de al menos 20 vuelos con aeronave informada):

| operador | asientos | nivel | valor | vuelos_que_cumplen | vuelos_con_esos_asientos | pct |
|---|---|---|---|---|---|---|


Aplicadas en el foco (vuelos sin aeronave):

| anio | metodo | aeronave_familia | aeronave_modelo | movimientos |
|---|---|---|---|---|


## 3. Sin cruce posible con las fuentes actuales

| caso | movimientos_foco |
|---|---|
| Aeronave sin matrícula (2019–2025) | 9988 |
| Operador sin matrícula (2019–2025) | 20536 |
| Origen/destino en lugar apto denunciado (sin coordenadas) | 287 |
| Pasajeros sin dato | 0 |

Muestra (foco, 2 por segmento): operador sin dato y sin matrícula:

| segmento | fecha | hora_utc | tipo_movimiento | origen_destino | clase_vuelo | aeronave_modelo | pasajeros |
|---|---|---|---|---|---|---|---|
| charter_linea | 2024-02-11 | 10:21:00 | aterrizaje | FDO | no_regular | Fairchild Metro III/23 (SA227) | 0 |
| charter_linea | 2025-02-04 | 23:54:00 | despegue | FDO | no_regular | Fairchild Metro III/23 (SA227) | 0 |
| instruccion | 2022-09-04 | 14:53:00 | aterrizaje | MOR | vuelo_escuela | Cessna 150 | 0 |
| instruccion | 2025-08-02 | 14:39:00 | aterrizaje | MOR | vuelo_escuela | Cessna 152 | 0 |
| linea_regular | 2023-06-29 | 15:23:00 | despegue | DIL | regular |  | 0 |
| linea_regular | 2024-03-13 | 19:45:00 | aterrizaje | DIL | regular |  | 0 |
| oficial | 2021-08-26 | 09:51:00 | despegue | MDP | vuelo_oficial_nacional |  | 0 |
| oficial | 2025-03-13 | 15:37:00 | aterrizaje | MDP | vuelo_oficial_nacional |  | 0 |
| privado | 2021-07-23 | 17:51:00 | aterrizaje | FDO | vuelo_privado_con_matricula_nacional | Robinson R66 | 2 |
| privado | 2025-11-22 | 14:35:00 | aterrizaje | MOR | vuelo_privado_con_matricula_nacional | Tecnam Astore | 0 |
| taxi_aereo | 2021-04-03 | 20:53:00 | despegue | FDO | no_regular | Beechcraft King Air 200/B200 | 7 |
| taxi_aereo | 2025-10-14 | 00:30:00 | despegue | FDO | vuelo_privado_con_matricula_nacional | Cessna Citation Mustang (510) | 0 |
| trabajo_aereo | 2019-02-13 | 19:22:00 | despegue | MPP | trabajo_aereo | Cessna 182 | 0 |
| trabajo_aereo | 2021-01-18 | 19:58:00 | despegue | MPP | trabajo_aereo | Cessna 182 | 0 |

Muestra (foco, 2 por segmento): aeronave sin dato y sin matrícula:

| segmento | fecha | hora_utc | tipo_movimiento | origen_destino | clase_vuelo | aerolinea_nombre | pasajeros |
|---|---|---|---|---|---|---|---|
| charter_linea | 2024-05-30 | 18:44:00 | despegue | AER | no_regular | LADE | 2 |
| charter_linea | 2025-05-19 | 12:12:00 | despegue | BCA | no_regular | LADE | 24 |
| instruccion | 2020-01-19 | 14:45:00 | aterrizaje | MOR | vuelo_escuela | Sin dato | 0 |
| instruccion | 2020-02-01 | 23:10:00 | aterrizaje | BCA | vuelo_escuela | Sin dato | 0 |
| linea_regular | 2020-02-05 | 16:44:00 | aterrizaje | EZE | regular | Aerolíneas Argentinas | 64 |
| linea_regular | 2020-03-17 | 11:39:00 | despegue | AER | regular | Aerolíneas Argentinas | 42 |
| oficial | 2021-08-26 | 09:51:00 | despegue | MDP | vuelo_oficial_nacional | Sin dato | 0 |
| oficial | 2025-03-13 | 15:37:00 | aterrizaje | MDP | vuelo_oficial_nacional | Sin dato | 0 |
| privado | 2019-10-04 | 19:42:00 | despegue | MDB | vuelo_privado_con_matricula_nacional | Sin dato | 0 |
| privado | 2023-03-23 | 22:53:00 | despegue | FDO | vuelo_privado_con_matricula_extranjera | Treston Aviation | 9 |
| taxi_aereo | 2020-02-28 | 19:59:00 | despegue | MOR | no_regular | Sin dato | 0 |
| taxi_aereo | 2024-06-07 | 10:18:00 | despegue | HPV | no_regular | Omni Taxi Aereo | 8 |
| trabajo_aereo | 2020-02-12 | 16:32:00 | aterrizaje | MPP | trabajo_aereo | Sin dato | 0 |
| trabajo_aereo | 2020-02-12 | 16:55:00 | despegue | MPP | trabajo_aereo | Sin dato | 0 |
