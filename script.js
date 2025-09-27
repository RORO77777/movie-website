document.addEventListener("DOMContentLoaded", function () {
    const list = document.querySelector("#movie-list ul")
    const forms = document.forms

    // delete & edit movies
    list.addEventListener("click", function (e) {
        if (e.target.className === 'delete') {
            // Your existing delete code
            const li = e.target.parentElement.parentElement;
            li.parentNode.removeChild(li);

        } else if (e.target.className === 'edit') {
            // The new edit functionality
            const li = e.target.parentElement.parentElement;
            const nameSpan = li.querySelector('.name');
            
            // If button is 'Save', it means we are in 'edit mode'
            if (e.target.textContent === 'Save') {
                const input = li.querySelector('input');
                const newName = input.value.trim();

                if (newName) {
                    nameSpan.textContent = newName;
                }
                
                nameSpan.style.display = 'block';
                input.remove();
                e.target.textContent = 'Edit';
                
            } else { // If button is 'Edit', enter 'edit mode'
                const currentName = nameSpan.textContent;
                
                // Create input field
                const input = document.createElement('input');
                input.type = 'text';
                input.value = currentName;
                input.classList.add('edit-input');

                // Replace the name span with the input field
                nameSpan.style.display = 'none';
                li.insertBefore(input, e.target.parentElement);
                input.focus();

                // Change button to 'Save'
                e.target.textContent = 'Save';
                
                // Handle saving on Enter key press
                input.addEventListener('keypress', function(event) {
                    if (event.key === 'Enter') {
                        e.target.click(); // 'Click' the Save button
                    }
                });
            }
        }
    })

    // add movie
    const addMovieForm = forms['add-movie']
    addMovieForm.addEventListener("submit", function (e) {
        e.preventDefault();

        // create elements
        const value = addMovieForm.querySelector('input[type="text"]').value;

        // check if the input is empty
        if (!value) {
            alert("Please enter a movie name!");
            return;
        }

        const li = document.createElement('li');
        const movieName = document.createElement('span')
        const deleteBtn = document.createElement('span')
        const editBtn = document.createElement('span')

        // Create a new span to hold both buttons
        const buttonsSpan = document.createElement('span');

        // adding content
        movieName.textContent = value;
        deleteBtn.textContent = 'Delete';
        editBtn.textContent = 'Edit';

        // adding classes
        movieName.classList.add('name');
        deleteBtn.classList.add('delete');
        editBtn.classList.add('edit');
        buttonsSpan.classList.add('buttons');

        // append to DOM
        li.appendChild(movieName);
        buttonsSpan.appendChild(editBtn);
        buttonsSpan.appendChild(deleteBtn);
        li.appendChild(buttonsSpan);
        list.appendChild(li);

        // reset the form
        addMovieForm.reset();
    })
})