function calcularPrecio() {
    let checkboxes = document.querySelectorAll('#ramoForm input[type="checkbox"]');
    let total = 0;
    checkboxes.forEach(cb => {
        if (cb.checked) total += parseFloat(cb.value);
    });
    document.getElementById('total').textContent = total;
}


function pagar() {
    // Deseleccionar todos los checkboxes
    const checkboxes = document.querySelectorAll('#ramoForm input[type="checkbox"]');
    checkboxes.forEach(cb => cb.checked = false);

    // Reiniciar el total
    document.getElementById('total').textContent = '0';

    // Alerta de pago simulado
    alert("¡Gracias por tu compra!");
}
