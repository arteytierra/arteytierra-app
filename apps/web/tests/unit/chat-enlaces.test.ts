/**
 * Qué se convierte en un enlace, y qué no.
 *
 * Esto no es un test de formato: es el límite entre lo que escribe un modelo y
 * lo que el navegador va a tratar como una dirección. Si `pedazos()` linkeara
 * algo que el modelo eligió, bastaría con pedirle al bot que escriba una URL
 * para que el sitio la ofrezca como propia.
 */
import { describe, it, expect } from 'vitest';
import { pedazos } from '@/lib/chatbot/enlaces';

describe('pedazos: los dominios propios', () => {
  it('linkea el sitio y arma el href solo', () => {
    const p = pedazos('Dejanos tus datos en arteytierra.org/contacto y listo');
    const enlace = p.find((x) => x.href);
    expect(enlace).toEqual({
      t: 'arteytierra.org/contacto',
      href: 'https://arteytierra.org/contacto',
    });
  });

  it('linkea las dos superficies de acequia', () => {
    for (const d of ['acequia.app', 'app.acequia.app']) {
      const p = pedazos(`Entrá a ${d} cuando quieras`);
      expect(p.find((x) => x.href)?.href).toBe(`https://${d}`);
    }
  });

  it('acepta el www del sitio', () => {
    const p = pedazos('en www.arteytierra.org hay más');
    expect(p.find((x) => x.href)?.href).toBe('https://www.arteytierra.org');
  });

  it('deja el punto final afuera de la direccion', () => {
    const p = pedazos('Mirá arteytierra.org/cursos.');
    const enlace = p.find((x) => x.href);
    expect(enlace?.href).toBe('https://arteytierra.org/cursos');
    // Y el punto sigue estando en el texto, en el pedazo de al lado.
    expect(p.map((x) => x.t).join('')).toBe('Mirá arteytierra.org/cursos.');
  });

  it('no pierde ni agrega texto', () => {
    const texto = 'Primero arteytierra.org/contacto, después acequia.app, chau';
    expect(pedazos(texto).map((x) => x.t).join('')).toBe(texto);
  });

  it('linkea varios dominios en el mismo mensaje', () => {
    const p = pedazos('arteytierra.org/contacto y también app.acequia.app/mapa');
    expect(p.filter((x) => x.href).map((x) => x.href)).toEqual([
      'https://arteytierra.org/contacto',
      'https://app.acequia.app/mapa',
    ]);
  });
});

describe('pedazos: lo que el modelo no puede convertir en enlace', () => {
  it('no linkea el dominio de un tercero', () => {
    const p = pedazos('Pagá en ejemplo-falso.com/pago ahora');
    expect(p.some((x) => x.href)).toBe(false);
  });

  it('no linkea un javascript: ni un data:', () => {
    for (const malo of ['javascript:alert(1)', 'data:text/html,<b>hola</b>']) {
      const p = pedazos(`Abrí ${malo}`);
      expect(p.some((x) => x.href)).toBe(false);
    }
  });

  it('un href propio nunca sale de lo que escribio el modelo', () => {
    // Aunque el texto traiga una direccion entera con otro esquema y otro
    // host, el href se arma concatenando https:// con el dominio reconocido.
    const p = pedazos('http://malo.example/arteytierra.org/contacto');
    for (const x of p) {
      if (x.href) expect(x.href.startsWith('https://arteytierra.org')).toBe(true);
    }
  });

  it('no linkea un subdominio que no esta en la lista', () => {
    const p = pedazos('probá mail.arteytierra.org.falso.com');
    for (const x of p) {
      if (x.href) expect(x.href).toBe('https://arteytierra.org');
    }
  });
});

describe('pedazos: el markdown de WhatsApp', () => {
  it('saca los asteriscos de las negritas', () => {
    expect(pedazos('Es la **Inmersión Viva**').map((x) => x.t).join('')).toBe(
      'Es la Inmersión Viva',
    );
  });

  it('devuelve un solo pedazo cuando no hay nada que linkear', () => {
    expect(pedazos('Hola, buenas')).toEqual([{ t: 'Hola, buenas' }]);
  });

  it('con texto vacio no devuelve pedazos', () => {
    expect(pedazos('')).toEqual([]);
  });
});
