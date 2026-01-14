import React from "react";
function Footer() {
    return (
        <footer className="text-center no-print">
            <small>
                <span>© Pymes 2025</span>
                <span className="m-4">-</span>
                <a href="tel:113"><span className="fa fa-phone"></span> 0810-888-1234</a>
                <span className="m-4">-</span>
                Seguinos en
                <a className="redes" href="https://www.facebook.com" style={{"backgroundColor": "#2962ff"}} target="_blank">
                <i title="Facebook" className="fab fa-facebook-f"></i>
                </a>
                <a className="redes" href="https://www.instragram.com" style={{"backgroundColor": "#ec4c51"}} target="_blank">
                <i title="Instagra" className="fab fa-instagram"></i>
                </a>
                <a className="redes" style={{"backgroundColor": "#00e676"}} href="https://www.whatsapp.com"
                    target="_blank">
                    <i title="WhatsApp" className="fab fa-whatsapp"></i>
                </a>
            </small>
        </footer>
    );
}

export { Footer };