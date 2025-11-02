import React, { useEffect, useState } from "react";
import { Modal, Box, Typography, Button, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

export default function CartModal({ open, handleClose }) {
    const [cart, setCart] = useState([]);

    // Load cart items from LocalStorage when model opens
    useEffect(() => {
        if(open) {
            const stored = JSON.parse(localStorage.getItem("cart")) || [];
            setCart(stored);
        }
    }, [open]);
    const removeItem = (id) => {
        const updated = cart.filter((item) => item.id !== id);
        setCart(updated);
        localStorage.setItem("cart" ,JSON.stringify(updated));
    };
    const total = cart.reduce((sum, item) => sum + item.price, 0);

    const checkout = () => {
        alert("Checkout successful!");
        localStorage.removeItem("cart");
        setCart([]);
        handleClose();
    };
    return (
        <Modal open={open} onClose={handleClose}>
            <Box sx={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                width: 400,
                bgcolor: "background.paper",
                borderRadius: 2,
                boxShadow: 24,
                p: 3,
            }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <Typography variant="h6">🛒 My Cart</Typography>
                    <IconButton onClick={handleClose}>
                        <CloseIcon />
                    </IconButton>
                </div>
                {cart.length === 0 ? (
                    <Typography sx={{ mt: 2 }}>Your cart is empty.</Typography>
                ) : (
                    <>
                    <div style={{ maxHeight: "300px" , overflowY: "auto", marginTop: "1rem" }}>
                    {cart.map((item) => (
                        <div key={item.id}
                        style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            marginTop: "0.5rem",
                        }}
                    >
                        <img src={item.image} alt={item.name} width="50" />
                        <Typography>{item.name}</Typography>
                        <Typography> Rs {item.price}</Typography>
                        <Button color="error" onClick={() => removeItem(item.id)}>
                            Romove
                        </Button>
                    </div>

                    ))} </div>
                    < hr/>
                    <Typography variant="subtitle1" sx={{ mt: 1 }}>
                        Total: Rs {total}
                    </Typography>
                    <Button
                    fullWidth variant="contained" sx={{ mt: 2 }} 
                    color="success"
                    onClick={checkout}>
                        checkout
                    </Button>
                    </>
                )}
            </Box>
        </Modal>
    );
}