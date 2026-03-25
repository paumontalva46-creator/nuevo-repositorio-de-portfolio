

//CREAMOS DOS CONTANTES

//EN LA PRIMERA SELECIONAMOS I GUARDAMOS TODOS LOS DATA IMG QUE LE HEMOS METIDO A LOS LINKS

const links = document.querySelectorAll('.Works-list a');

//EN LA SEGUNDA SELECCIONAMOS Y GUARDAMOS EL CONTENEDOR QUE EN UN PRINCIPIO ERA BEIGE
const contenedorBeige = document.querySelector('.Works-list');
/*luego cogemos la variable links y le hacemos un forEach
para decirle por cada data img(link en este caso inventado) haz algo
*/
links.forEach(link => {
    //ESE "ALGO", UN EVENTO DE ESCUCHA
    link.addEventListener('mouseenter', () => {
        /*EN EL QUE CADA VEZ QUE SE HAGA MOUSSEENTER
        SE GUARDE LA RUTA PERSONALIZADA QUE HEMOS CREADO
        EN HTML*/
        const rutaImagen = link.getAttribute('data-img');
        
        /*Y ENTONCES ES AQUI EN LA PRIMERA LINIA
        DONDE SELECCIONAMOS EL CONTENEDOR BEIGE
        Y METEMOS UN BACKGROUND IMAGE QUE CONTIENE LA URL
        Y EL SIMBOLO DEL DOLAR QUE HACE REFERENCIA A NUESTRA CONSTANTE
        CREADA CON ANTERIORIDAD*/
        contenedorBeige.style.backgroundImage = `url('${rutaImagen}')`;
        contenedorBeige.style.backgroundSize = 'cover';      // El zoom que volies
        contenedorBeige.style.backgroundPosition = 'center'; // Centrat
    });

    
    link.addEventListener('mouseleave', () => {
       
        contenedorBeige.style.backgroundImage = 'none';
    });
});