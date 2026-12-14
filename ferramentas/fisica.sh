# uso: bash fisica.sh  -> confere a física do cap. 7 contra os problemas dos livros
cd "$(dirname "$0")"; M=$(mktemp); (echo 'const OM=7.292e-5,rad=x=>x*Math.PI/180,CAP={7:{}},K={},KD={},lat=x=>x;const fr=()=>"",c_=fr,eq=fr,nf=fr;'; cat ../modulos/cap07.js teste_fisica_cap07.js) > $M; bash njs.sh $M; rm $M
