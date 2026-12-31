import lacreOlivo from './lacre-olivo/tema.js'
import cisnesLago from './cisnes-lago/tema.js'
import jardinNoche from './jardin-noche/tema.js'
import atardecer from './atardecer/tema.js'
import vinoLino from './vino-lino/tema.js'
import editorial from './editorial/tema.js'
import azulPolvo from './azul-polvo/tema.js'
import celesteArcos from './celeste-arcos/tema.js'
import encajeBordo from './encaje-bordo/tema.js'
import nubesCalesita from './nubes-calesita/tema.js'
import salviaPolaroid from './salvia-polaroid/tema.js'
import unicornioArcoiris from './unicornio-arcoiris/tema.js'
import ositoAviador from './osito-aviador/tema.js'
import rosaAcuarela from './rosa-acuarela/tema.js'
import fotosLetras from './fotos-letras/tema.js'
import nuestroOsito from './nuestro-osito/tema.js'

export const categorias = {
  casamiento: 'Casamiento',
  quince: '15 años',
  infantil: 'Cumpleaños infantiles',
  cumpleanos: 'Cumpleaños',
}

export const temas = {
  'lacre-olivo': lacreOlivo,
  'cisnes-lago': cisnesLago,
  'jardin-noche': jardinNoche,
  atardecer,
  'vino-lino': vinoLino,
  editorial,
  'azul-polvo': azulPolvo,
  'celeste-arcos': celesteArcos,
  'encaje-bordo': encajeBordo,
  'salvia-polaroid': salviaPolaroid,
  'nubes-calesita': nubesCalesita,
  'unicornio-arcoiris': unicornioArcoiris,
  'osito-aviador': ositoAviador,
  'rosa-acuarela': rosaAcuarela,
  'fotos-letras': fotosLetras,
  'nuestro-osito': nuestroOsito,
}

export const temasDeCategoria = (categoria) =>
  Object.values(temas).filter((t) => t.categoria === categoria)
