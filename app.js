document.addEventListener('DOMContentLoaded', () => {
    // Selección de elementos del DOM
    const inputName = document.querySelector('.input-name');
    const buttonAdd = document.querySelector('.button-add');
    const buttonDraw = document.querySelector('.button-draw');
    const nameList = document.querySelector('ul');
    const resultList = document.querySelector('.result-list');
    
    // Array para almacenar los nombres
    let friends = [];
    
    // Función para agregar un nombre a la lista
    buttonAdd.addEventListener('click', () => {
        const name = inputName.value.trim();
        
        // Validar entrada
        if (name === '') {
            alert('Por favor, ingrese un nombre válido');
            return;
        }
        
        // Agregar nombre al array y a la lista visual
        friends.push(name);
        const li = document.createElement('li');
        li.textContent = name;
        nameList.appendChild(li);
        
        // Limpiar campo de entrada
        inputName.value = '';
    });
    
    // Función para realizar el sorteo
    buttonDraw.addEventListener('click', () => {
        // Verificar si hay nombres en la lista
        if (friends.length === 0) {
            alert('Por favor, agregue al menos un nombre antes de sortear');
            return;
        }
        
        // Seleccionar un nombre aleatorio
        const randomIndex = Math.floor(Math.random() * friends.length);
        const selectedFriend = friends[randomIndex];
        
        // Mostrar el resultado
        resultList.textContent = `¡El amigo secreto es: ${selectedFriend}!`;
    });
});
