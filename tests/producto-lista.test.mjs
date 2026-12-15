import './helpers/env.mjs';
import {resetStorage,leer} from './helpers/env.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
const {abrirNuevoProducto,guardarProductoModal}=await import('../modules/productos.js');

const LISTAS=[{id:'lp-past',nombre:'Pastillas GRP',tramos:[{t:5,p:26794},{t:10,p:25559}]}];
function modal(campos,fijoActivo){
  const base=()=>({textContent:'',innerHTML:'',value:'',style:{},className:'',classList:{add(){},remove(){},contains:()=>false}});
  const els={};
  for(const [id,value] of Object.entries(campos))els[id]={...base(),value};
  els['tb-fijo']={...base(),classList:{add(){},remove(){},contains:()=>fijoActivo}};
  document.getElementById=id=>els[id]||(els[id]=base());
}

test('producto nuevo con lista asignada queda por tramos (el ticket aplica los descuentos por cantidad)',()=>{
  resetStorage({orders:[],productos:[{id:'v-cal',emoji:'💀',nombre:'Calaveras',tramos:[],activo:true}],listasPrecios:LISTAS});
  modal({'pm-emoji':'🔺','pm-nombre':'Illuminati','pm-costo':'6290','pm-unit':'ud','pm-lista-id':'lp-past'},true);
  abrirNuevoProducto();guardarProductoModal();
  const p=leer().productos.at(-1);
  assert.equal(p.nombre,'Illuminati');
  assert.equal(p.tipo,'tramos');
  assert.deepEqual(p.tramos,LISTAS[0].tramos);
});

test('producto nuevo sin lista y con precio fijo sigue siendo fijo',()=>{
  resetStorage({orders:[],productos:[{id:'v-cal',emoji:'💀',nombre:'Calaveras',tramos:[],activo:true}],listasPrecios:LISTAS});
  modal({'pm-emoji':'📦','pm-nombre':'Otro','pm-costo':'0','pm-unit':'ud','pm-lista-id':'','pm-precio-fijo':'500'},true);
  abrirNuevoProducto();guardarProductoModal();
  const p=leer().productos.at(-1);
  assert.equal(p.tipo,'fijo');
  assert.deepEqual(p.tramos,[{t:1,p:500}]);
});
