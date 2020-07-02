import React from 'react'

const Hero = (props) => {
    const landingpage = props.landingpage

    return (
        <div>
            <div style={{
                width: '100vw',
                height: '950px',
                backgroundImage: `url(${landingpage.hero_image})`,
                backgroundPosition: 'center',
                backgroundSize: 'cover',
                backgroundRepeat: 'no-repeat',
            }}></div>
            <div style={{position: 'absolute', top: '200px', width: '100vw'}}>
                <div style={{position: 'relative'}}>
                    <div style={{maxWidth:1200, marginLeft: 'auto', marginRight: 'auto', padding: '20px 20px'}}>
                        <h1 style={{color: landingpage.title_colour}}>{landingpage.hero_title}</h1>
                        <h2 style={{color: landingpage.title_colour}}>{landingpage.hero_subtitle}</h2>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Hero