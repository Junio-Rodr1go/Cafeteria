// "Olá! Eu tenho uma pequena cafeteria e quero criar um site para o meu negócio.
// Eu gostaria que o site tivesse uma página inicial bonita, mostrando fotos do café, o cardápio com preços, e uma seção para as pessoas entrarem em contato ou fazerem pedidos online.
// Também queria que fosse responsivo, funcionando bem no celular e no computador, e com cores que combinem com o tema rústico e aconchegante da cafeteria.
// Ah, e se possível, queria que tivesse um mapa mostrando a localização da loja e links para nossas redes sociais."


// Layout
const a = document.querySelectorAll(".layout a")
if (window.location.href.includes("index.html")) {

    // Carrossel
    const mainImg = document.querySelector('.main')
    const carrossel = document.querySelector('.carrossel')
    const imgs = ['imgs/carrossel/carrossel.png', 'imgs/carrossel/muitoBom.webp', 'imgs/carrossel/caféCarrossel.webp']
    a[0].classList.add('IndexClicked')
    const container = document.querySelector('#carrossel span');
    let currentIndex = 0;

    function slideNext() {
        const slideWidth = 600;
        container.style.transition = 'transform 0.5s ease-in-out';
        container.style.transform = `translateX(-${slideWidth}px)`;

        setTimeout(() => {
            const first = container.children[0];
            container.appendChild(first);

            container.style.transition = 'none';
            container.style.transform = 'translateX(0)';

            updateClasses();
        }, 500);
    }

    function updateClasses() {
        const imgs = container.querySelectorAll('img');

        imgs.forEach((img, index) => {
            img.classList.remove('main', 'blur');
            if (index === 2) {
                img.classList.add('main');
                img.style.transform = 'scale(1)';
                img.style.filter = 'none';
            } else {
                img.classList.add('blur');
                img.style.transform = 'scale(0.7)';
                img.style.filter = 'blur(2px)';
            }
        });
    }

    updateClasses();
    setInterval(slideNext, 3000);
// -----------------------------------------------------------------------------------

}
if (window.location.href.includes("Menu.html")) {
    a[1].classList.add('MenuClicked')
    const menu = document.querySelector('.menu')

    function NewCoffee(name, img, description) {
        return `<div class="coffee" data-aos="fade-up" data-aos-duration="500"><span ><img src="${img}" alt=""></span><span><h2>${name}</h2><p>${description}</p class="coffee"><h2 id="price"></h2></span></div> `

    }

    const coffees = {'Café com leite': ['../imgs/carrossel/caféCarrossel.webp', 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Officia corrupti aperiam architecto, sit debitis similique nesciunt recusandae quibusdam dicta ut obcaecati excepturi totam vitae corporis laborum ad ullam quis minus.'],
        'Café preto': ['../imgs/carrossel/muitoBom.webp', 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Officia corrupti aperiam architecto, sit debitis similique nesciunt recusandae quibusdam dicta ut obcaecati excepturi totam vitae corporis laborum ad ullam quis minus.'],
        'Café sem açúcar': ['../imgs/carrossel/muitoBom.webp', 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Officia corrupti aperiam architecto, sit debitis similique nesciunt recusandae quibusdam dicta ut obcaecati excepturi totam vitae corporis laborum ad ullam quis minus.'],
        'Café brasileiro': ['../imgs/carrossel/muitoBom.webp', 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Officia corrupti aperiam architecto, sit debitis similique nesciunt recusandae quibusdam dicta ut obcaecati excepturi totam vitae corporis laborum ad ullam quis minus.'],
        'Café premium': ['../imgs/carrossel/muitoBom.webp', 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Officia corrupti aperiam architecto, sit debitis similique nesciunt recusandae quibusdam dicta ut obcaecati excepturi totam vitae corporis laborum ad ullam quis minus.'],
        'Café saboroso': ['../imgs/carrossel/muitoBom.webp', 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Officia corrupti aperiam architecto, sit debitis similique nesciunt recusandae quibusdam dicta ut obcaecati excepturi totam vitae corporis laborum ad ullam quis minus.']
    }
    Object.keys(coffees).forEach( name => {  
        const [img, description] = coffees[name]
        menu.innerHTML += NewCoffee(name, img, description)
    })

    
    
    

}
if (window.location.href.includes("AboutUs.html")) a[2].classList.add('AboutUsClicked')
if (window.location.href.includes("Contact.html")) a[3].classList.add('ContactClicked')




