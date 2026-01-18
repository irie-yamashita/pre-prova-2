
function Gallery () {

    // Aquí he utilitzat imatges diferents (desktop, tablet mobile) per veure millor la diferència, però en veritat seria la mateixa img, però amb dimensions/resolucions diferents (1920x1080, 1280x720, 640x480)
    return(
        <div className="flex">
            <img
                src="/images/desktop-img.jpg"
                alt="Foto dispositivo"
                srcSet="/images/mobile-img.jpg 480w, /images/tablet-img.jpg 720w, /images/desktop-img.jpg 1440w"
                loading="lazy"
            />
        </div>
    )
}

export function GalleryMultipleFormat () {
    return (
        <div className="flex">
            <picture>
                {/* #1 - AVIF */}
                <source
                    srcSet="/images/mobile-img.avif 480w, /images/tablet-img.avif 720w, /images/desktop-img.avif 1440w"
                    type="avif"
                />
                {/* #2 - WEBP */}
                <source
                    srcSet="/images/mobile-img.webp 480w, /images/tablet-img.webp 720w, /images/desktop-img.webp 1440w"
                    type="webp"
                />
                {/* #3 - JPG (fallback) */}
                <img
                    src="/images/desktop-img.jpg"
                    alt="Foto dispositivo"
                    srcSet="/images/mobile-img.jpg 480w, /images/tablet-img.jpg 720w, /images/desktop-img.jpg 1440w"
                    loading="lazy"
                />
            </picture>
        </div>
    )
}

export default Gallery;