import { useState } from "react"
import Login from "./Login"
import { Button } from "react-bootstrap"
import { Modal } from "react-bootstrap"
export default function Modals() {
    const[show,setShow]=useState(true);
    return (
        <div className="nodal-container">
            fwesfsagdfvsfds
            <Modal show={show} onHide={()=>setShow(false)}>
                <Modal.Header closeButton>
                    <Modal.Title>
                        Login Page
                    </Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Login/>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={()=>setShow(false)}>Close</Button>
                    <Button variant="primary" onClick={()=>setShow(true)}>Save changes</Button>
                </Modal.Footer>
            </Modal>
        </div>
    )
}