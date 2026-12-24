# Entrega del ejemplar en la DNDA — en persona

Expediente `EX-2026-112886704- -APN-DNDA#MJ`, caratulado el 22/11/2026.
Hoja de campo para presentar el sobre en Buenos Aires. El detalle completo del
trámite está en `INFORME-propiedad-intelectual.md`, §3.

---

## Dónde y cuándo

**Dirección Nacional del Derecho de Autor — Sede Central**
Moreno 1230, CABA. Mesa de entradas.
**Lunes a viernes, de 9:30 a 14:30.** Teléfono (011) 4124-7200.

Puede ir cualquier persona; no hace falta que vaya el autor.

### El 28 de diciembre de 2026

**Abre.** Es lunes y no es feriado. El asueto de fin de año de la
Administración Pública Nacional —Decreto 1512/2026— cubre **sólo el 24 y el 31
de diciembre**, y la DNDA depende del Ministerio de Justicia, así que ese
asueto no la alcanza el 28.

Igual conviene llamar al (011) 4124-7200 la mañana del viernes 25 o del mismo
lunes antes de salir: entre Navidad y Año Nuevo las mesas de entradas a veces
recortan el horario por decisión interna, y eso no sale en ningún boletín.

---

## Qué va en el pendrive

Los cuatro archivos de `_legal/deposito/v1.1/`, en la raíz del pendrive, sin
carpeta que los envuelva. **33 MB en total**, así que cualquier pendrive sirve.

| Archivo | Tamaño | Qué es |
|---|---:|---|
| `acequia-fuente-v1.1.tar.gz` | 34.341.580 B (32,8 MiB) | La obra: el código fuente completo del monorepo en la versión depositada |
| `MANIFIESTO-v1.1.txt` | 189.034 B (185 KiB) | La lista de todos los archivos del tarball con su SHA-256, uno por línea |
| `DECLARACION-DE-AUTORIA.txt` | 5.581 B | La declaración de autoría y titularidad. **Esta además se imprime y se firma a mano** |
| `LEEME-SOPORTE.txt` | 1.257 B | La hoja de ruta del soporte: qué es cada archivo, el expediente y el documento de referencia |

El SHA-256 del tarball es
`f7fcfa64cab7a8f61b4966c3ae64b4a7d7b04353b31ef1f322086e0f2a375b6c`, y está
escrito dentro de la declaración: si alguna vez hay que probar que el pendrive
no se tocó, ese número es la prueba.

**Formatear el pendrive en FAT32 o exFAT**, no NTFS: el sobre puede abrirse
dentro de tres años en cualquier máquina.

---

## Paso a paso

**1. Copiá los cuatro archivos al pendrive.**
Desde `C:\Arte y Tierra\0. Claude\_legal\deposito\v1.1\`. Los cuatro, nada más
que los cuatro, sueltos en la raíz.

**2. Verificá que se copiaron bien.** En PowerShell, con el pendrive en `E:`:

```powershell
Get-FileHash E:\acequia-fuente-v1.1.tar.gz -Algorithm SHA256 | Format-List
```

Tiene que dar `F7FCFA64CAB7A8F61B4966C3AE64B4A7D7B04353B31EF1F322086E0F2A375B6C`.
Si da otra cosa, la copia falló: borrá y repetí.

**3. Imprimí y firmá la declaración.**
`DECLARACION-DE-AUTORIA.txt`, en A4. Completá a mano «Lugar y fecha» y firmá al
pie, sobre la aclaración. Va **en papel, adentro del sobre**, además de ir en el
pendrive.

**4. Imprimí las dos carátulas.**
De `C:\Arte y Tierra\Acequia\registro de marca\deposito de obra inedita de software\`:
`1-CARATULA-EXPEDIENTE…` y `2-CARATULA-VARIABLE…`. Estas **no** van adentro.

**5. Armá el sobre.**
Papel madera, A4 como mínimo. Adentro: el pendrive y la declaración firmada.
Cerralo y **firmá cruzando los puntos de cierre** — la firma tiene que pisar el
pegado: es lo que prueba que el sobre no se abrió.

**6. Escribí por fuera, a mano o en etiqueta:**

```
acequia  (v1.1)
Jonatan Gabriel Palma
EX-2026-112886704- -APN-DNDA#MJ
```

**7. Pegá o engrapá las dos carátulas por fuera** del sobre cerrado.

**8. Llevalo a Moreno 1230**, mesa de entradas, 9:30 a 14:30.
Llevá tu DNI. **Pedí constancia de recepción** —sello y fecha en una copia, o
el comprobante que den— y sacale una foto antes de irte. Ése es el papel que
prueba que entregaste dentro del plazo.

**9. Guardá la constancia** y anotá la alarma de los tres años: la renovación
va dentro de los **30 días posteriores** al vencimiento del depósito, ni antes
ni después, o lo depositado se destruye.

---

## Por qué conviene que sea el 28 y no más adelante

El plazo del archivo `3-CONDICIONES` son **60 días hábiles administrativos**
desde el 22/11/2026, por los arts. 1.º y 2.º de la Disposición D.N.D.A. N.º
1/2018. Vence alrededor de **fines de febrero de 2027**. Si no llega a tiempo,
el art. 3.º habilita a mandar el expediente a guarda temporal **sin otorgar el
registro**, y el arancel pagado se pierde con él. Entregándolo el 28 el plazo
deja de existir.

---

## Fuentes

- [DNDA — Depósito de obra inédita](https://www.argentina.gob.ar/servicio/deposito-de-obra-inedita) (sede y horario)
- [Decreto 972/2024](https://www.argentina.gob.ar/normativa/nacional/405907/texto) (plazo de tres años y renovación)
- Disposición D.N.D.A. N.º 1/2018, arts. 1.º a 4.º — citada en `RE-2026-112886587`
- Decreto 1512/2026 — asueto de la APN del 24 y 31 de diciembre de 2026
