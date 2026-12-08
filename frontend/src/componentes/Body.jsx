import React from "react";

export default function Body(){
    return(
        <main>
            <section className="bg-dark text-white text-center py-5 position-relative" style={{
                backgroundImage:"linear-gradient(rgba(0,0,0,0.75),rgba(0,0,0,0.75)),url('https://agroquivir.com/wp-content/uploads/2024/07/shutterstock_2424596189_11zon.jpg')",
                backgroundSize:'cober', backgroundPosition: 'center'
            }}> 
            <div className="container py-5">
                <h1 className="dispay-4 fw-blod">Innovacion Agricola en Cultivos Vertocales</h1>
                <p className="lead mx-auto text-light" style={{maxWidth: "800px"}}>
                    Digitalización y centralización del control de riego, consumo hídrico y seguimiento agrónomico para los productores de Santiago Casandejé. 
                </p>     
            </div>
            </section>
            <section className="conteiner my-5">
                <h2 className="text-center mb-4 text-dark fw-bold">Modulos del Sistema Web</h2>
                <div className="row g-4">
                    
                    <div className="col-md-4">
                        <div className="card h-100 shadow-sm border-0 border-top border-success border-4">
                            <div className="card-body p-4">
                                <h5 className="card-title text-success fw-bold">💧Control de Riego y Agua del cultivo vertical💧</h5>
                                <p className="card-text text-muted">Registro manual del consumo hìdrico por cada ciclo de riego, garantisando el ahorro de recurso de ello para que pueda ser acpto y ponerlo en practica</p>
                    
                    
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="card h-100 shadow-sm border-0 border-top border-success border-4">
                            <div className="card-body p-4">
                                <h5 className="card-title text-success fw-bold">🌳siembra y cosecha del cultivo vertical.🌳</h5>
                                <p className="card-text text-muted">siembras y cosechas de el huerto vertical con el conjunto de informacion para realizarlo</p>
                    
                    
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="card h-100 shadow-sm border-0 border-top border-success border-4">
                            <div className="card-body p-4">
                                <h5 className="card-title text-success fw-bold">🌱seguimiento del proseso del proyecto.🌱</h5>
                                <p className="card-text text-muted">seguimiento del proceso de crecimiento del cultivo vertical para poder practicarlo y mejorarlo</p>
                    
                    
                            </div>
                        </div>
                    </div>
                </div>
                <div className="p-4 mt-5 rounded-3 bg-light border border-success border-opacity-25">
                    <h4 className="text-success fw-bold">Impacto Social en Santiago Casandeje</h4>
                    <p className="mb-0 text-secondary">
                        Este sistema remplasa las bitacoras por una plataforma accesible y confiable para que familias y productorea locales tomen decisiones oportunas
                    </p>
                </div>
            </section>
        </main>
    );
}