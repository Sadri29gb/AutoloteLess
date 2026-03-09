import indexPageData from './pages/indexpage';

const getData = (page)=>{
    console.log(`Cargando la data de página ${page}`);
    switch (page){
        case "/index.html":
            return indexPageData;
        case "/contacts.html":
            return {
                "backgroundId":"10",
                "actionMessage": "Contactanos"
            }
        case "/about.html":
            return {
                "backgroundId":"210",
                "actionMessage": "About"
            }
    }
    return {}; //Estructura Json
}

export default getData;


const galleryContext = {
  gallery_items: Array.from({ length: 20 }, (_, i) => ({
    "item-img": `https://picsum.photos/id/${20 + i}/320/320`,
    "item-img-large": `https://picsum.photos/id/${20 + i}/640/640`,
    "item-alt": `Imagen de galería ${i + 1}`,
    "item-caption": `Descripción opcional para imagen ${i + 1}`
  }))
};

module.exports = galleryContext;