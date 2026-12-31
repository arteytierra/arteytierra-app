# Entrega del ejemplar en la DNDA — en persona

Expediente `EX-2026-112886704- -APN-DNDA#MJ`, caratulado el 22/11/2026.
Lo presenta **Bianca**, sobrina de Jonatan, en Buenos Aires. El detalle completo
del trámite está en `INFORME-propiedad-intelectual.md`, §3.

La hoja de una carilla que se le entrega a ella —con el paso a paso en lenguaje
llano, sin jerga de git ni de hashes— es
`C:\Arte y Tierra\Acequia\registro de marca\deposito de obra inedita de software\INSTRUCCIONES-PARA-BIANCA.txt`.
Este archivo es la versión técnica, para Jonatan.

---

## Dónde y cuándo

**Dirección Nacional del Derecho de Autor — Sede Central**
Moreno 1230, CABA. Mesa de entradas.
**Lunes a viernes, de 9:30 a 14:30.** Teléfono (011) 4124-7200.

Puede ir cualquier persona; no hace falta que vaya el autor. Conviene llamar la
mañana anterior: en enero las mesas de entradas a veces recortan el horario por
decisión interna y eso no sale en ningún boletín.

El plazo de entrega son **60 días hábiles administrativos** desde el 22/11/2026,
por los arts. 1.º y 2.º de la Disposición D.N.D.A. N.º 1/2018, y vence alrededor
de **fines de febrero de 2027**. Si no llega a tiempo, el art. 3.º habilita a
mandar el expediente a guarda temporal **sin otorgar el registro**, y el arancel
se pierde con él.

---

## Qué va en el pendrive

Los cuatro archivos de `_legal/deposito/v1.2/`, en la raíz del pendrive, sin
carpeta que los envuelva. Hay una copia lista para pasarle a Bianca en
`C:\Arte y Tierra\Acequia\registro de marca\deposito de obra inedita de software\pendrive\`.
**35 MB en total**, así que cualquier pendrive sirve.

| Archivo | Tamaño | Qué es |
|---|---:|---|
| `acequia-fuente-v1.2.tar.gz` | 36.342.628 B (34,7 MiB) | La obra: el código fuente completo del monorepo en la versión depositada |
| `MANIFIESTO-v1.2.txt` | 224.421 B (219 KiB) | La lista de los 2.001 archivos del tarball con su SHA-256, uno por línea |
| `DECLARACION-DE-AUTORIA.txt` | 6.407 B | La declaración de autoría y titularidad. **Esta además se imprime y se firma a mano** |
| `LEEME-SOPORTE.txt` | 1.729 B | La hoja de ruta del soporte: qué es cada archivo, el expediente y el documento de referencia |

El SHA-256 del tarball es
`8f83c859dcc535f99263a37132880ac935bb6b7e8ae987c5cf89877d66051bee`, y está
escrito dentro de la declaración, del manifiesto y del LEEME: si alguna vez hay
que probar que el pendrive no se tocó, ese número es la prueba.

**Formatear el pendrive en FAT32 o exFAT**, no NTFS: el sobre puede abrirse
dentro de tres años en cualquier máquina.

### La versión depositada no es la que dice el documento de referencia

El expediente se inició con la obra en `v1.1` (commit `4a28534`, 21/11/2026), y
de ahí viene la cadena `ACEQUIA-V1.1-4A28534` que quedó estampada en la carátula
variable. Lo que se deposita es **`v1.2`, commit `a39a044` del 31/12/2026**: la
misma obra, un mes y medio más de desarrollo —el portón, los asientos de
Estudio, el pronóstico, el espejo de agua por satélite, el portugués completo—,
311 archivos y 74.400 líneas más.

**El documento de referencia no se toca**: es el identificador con el que la
Dirección vincula el expediente y su renovación, no un número de versión, y
cambiarlo exigiría una subsanación por TAD. La declaración, el manifiesto y el
LEEME dicen expresamente las dos cosas —el identificador registral y el commit
realmente depositado— así que el soporte no se contradice con la carátula.

---

## Paso a paso

**1. Copiar los cuatro archivos al pendrive**, sueltos en la raíz.

**2. Verificar que la copia no se corrompió.** Con el pendrive en `E:`:

```powershell
Get-FileHash E:\acequia-fuente-v1.2.tar.gz -Algorithm SHA256 | Format-List
```

Tiene que dar `8F83C859DCC535F99263A37132880AC935BB6B7E8AE987C5CF89877D66051BEE`.
Si da otra cosa, la copia falló: borrar y repetir.

**3. Imprimir y firmar la declaración.**
`DECLARACION-DE-AUTORIA.txt`, en A4, son 4 carillas. Completar a mano «Lugar y
fecha» y firmar al pie, sobre la aclaración. Va **en papel, adentro del sobre**,
además de ir en el pendrive. **Esto lo firma Jonatan de puño y letra**, no
Bianca: si no van a estar juntos, la hoja firmada se le manda por correo o se
firma antes de entregarle las cosas.

**4. Imprimir las dos carátulas.**
`1-CARATULA-EXPEDIENTE…` y `2-CARATULA-VARIABLE…`. Éstas **no** van adentro.

**5. Armar el sobre.**
Papel madera, A4 como mínimo. Adentro: el pendrive y la declaración firmada.
Cerrarlo y **firmar cruzando los puntos de cierre** — la firma tiene que pisar
el pegado. También es firma de Jonatan.

**6. Escribir por fuera:**

```
acequia  (v1.2)
Jonatan Gabriel Palma
EX-2026-112886704- -APN-DNDA#MJ
```

**7. Pegar o engrapar las dos carátulas por fuera** del sobre cerrado.

**8. Presentarlo en Moreno 1230**, mesa de entradas, 9:30 a 14:30, con DNI.
**Pedir constancia de recepción** —sello y fecha— y fotografiarla antes de
irse. Ése es el papel que prueba que se entregó dentro del plazo.

**9. Guardar la constancia** y anotar la alarma de los tres años: la renovación
va dentro de los **30 días posteriores** al vencimiento del depósito, ni antes
ni después, o lo depositado se destruye. En la renovación hay que repetir el
documento de referencia `ACEQUIA-V1.1-4A28534` exactamente igual.

---

## Fuentes

- [DNDA — Depósito de obra inédita](https://www.argentina.gob.ar/servicio/deposito-de-obra-inedita) (sede y horario)
- [Decreto 972/2024](https://www.argentina.gob.ar/normativa/nacional/405907/texto) (plazo de tres años y renovación)
- Disposición D.N.D.A. N.º 1/2018, arts. 1.º a 4.º — citada en `RE-2026-112886587`
