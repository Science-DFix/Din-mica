# uso: bash fisica89.sh  -> confere a física dos caps. 8 e 9 contra os problemas dos livros; o certo é nenhum "RUIM"
cd "$(dirname "$0")"; M=$(mktemp); (echo 'const OM=7.292e-5,rad=x=>x*Math.PI/180;'; cat ../modulos/fis08.js teste_fisica_cap0809.js) > $M; bash njs.sh $M; rm $M
