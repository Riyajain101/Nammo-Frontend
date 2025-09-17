import React from 'react';
import 'bootstrap-icons/font/bootstrap-icons.css';
import { Link } from 'react-router-dom';
import BulletViewer from './BulletViewer';
import Navbar from '../common/Navbar';
import Footer from '../common/Footer';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const BulletViewPage = () => {
    return (
        <div className="d-flex flex-column min-vh-100 overflow-hidden nammo-background ">
            <Navbar />

            <div className="flex-grow-1 mt-4">
                <div className="container py-2">
                    <div className="border border-3 border-nammo rounded-top-4 p-1">
                        <div className="row g-3 ">
                            <div className="col-1 m-0">
                                <div className='w-50 pt-3'> <div className="arrow-btn">
                                    <ArrowLeft />
                                </div>
                                    <div className="arrow-btn h-25 mt-1 d-flex align-items-center justify-content-center ">
                                        < ArrowRight />
                                    </div>
                                </div>
                            </div>
                            <div className="col-8 bg-white border border-2  border-dark text-center small w-75 h-25  text-primary ">
                                Linjal
                            </div>

                            <div className="col-2 text-end ">
                                <Link to="/product/1" className="btn text-primary p-0">
                                    <i className="bi bi-x-lg"></i>
                                    <small className="d-block text-primary">Close</small>
                                </Link>
                            </div>

                            <div
                                className="col-12 d-flex justify-content-center align-items-center position-relative"
                                style={{ minHeight: '380px' }}
                            >
                                <BulletViewer className="h-100" />

                                <div className="position-absolute start-0 top-50 translate-middle-y ms-3">
                                    <div className="text-primary fw-bold small">Muzzle velocity</div>
                                    <div className="text-primary small">900 m/s</div>
                                </div>
                            </div>

                            <div className=" col-6 d-flex gap-3 justify-content-end  align-items-end">
                                <div className="border border-2 border-dark rounded-0 px-4 py-2 bg-white fw-bold">
                                    Animation 1
                                </div>
                                <div className="border border-2 border-dark rounded-0 px-4 py-2 bg-white fw-bold">
                                    Animation 2
                                </div>
                                <div className="border border-2 border-dark rounded-0 px-4 py-2 bg-white fw-bold">
                                    Cut-through
                                </div>
                            </div>
                            <div className="col-6 d-flex justify-content-end mt-3 text-primary">
                                <div className="border border-3 border-nammo small" style={{ minWidth: '300px' }}>
                                    <div className="border-bottom-naamo fw-bold text-uppercase p-2">
                                        Small Caliber Ammunition
                                    </div>
                                    <div className="d-flex justify-content-between">
                                        <div className="p-2">
                                            <div className="fw-bold">Project weight</div>
                                            <div className="fw-bold">Muzzle velocity</div>
                                            <div className="fw-bold">Penetration</div>
                                            <div className="fw-bold">Service temperature</div>
                                            <div className="fw-bold">Safety temperature</div>
                                        </div>
                                        <div className="divider-nammo p-2">
                                            <div><small>4.5 g (69 gr) ± raal</small></div>
                                            <div><small>900 m/s ±50 m/s</small></div>
                                            <div><small>NATO plate at 550 m</small></div>
                                            <div><small>-54 °C to +52°C</small></div>
                                            <div><small>-54 °C to +71°C</small></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default BulletViewPage;
