
      if (!localStorage.getItem('contacts')) {
        localStorage.setItem('contacts', JSON.stringify([
          { id: 1, firstname: 'John', lastname: 'Doe', email: 'JD@email.com', isEdited: false },
          { id: 2, firstname: 'Jane', lastname: 'Doe', email: 'JeD@email.com', isEdited: false }
        ]));
      }

      function contactApp() {
        return {
          contacts: JSON.parse(localStorage.getItem('contacts')) || [],
          search: '',
          newContact: { firstname: '', lastname: '', email: '' },
          
          // Variables d'état pour le tri
          sortKey: 'firstname', // Colonne par défaut
          sortAsc: true,        // Ordre croissant par défaut (A -> Z)

          addContact() {
            if (this.newContact.firstname.trim() && this.newContact.lastname.trim() && this.newContact.email.trim()) {
              this.contacts.push({
                id: Date.now(),
                firstname: this.newContact.firstname,
                lastname: this.newContact.lastname,
                email: this.newContact.email,
                isEdited: false
              });
              this.saveToLocalStorage();
              this.newContact = { firstname: '', lastname: '', email: '' };
            }
          },

          // Sécurité tri : On supprime par ID car le tri modifie l'ordre du tableau affiché
          deleteContact(id) {
            this.contacts = this.contacts.filter(c => c.id !== id);
            this.saveToLocalStorage();
          },

          // Gère le changement de colonne ou l'inversion du sens de tri
          sortBy(key) {
            if (this.sortKey === key) {
              this.sortAsc = !this.sortAsc; // Inverse le sens si on reclique sur la même colonne
            } else {
              this.sortKey = key;
              this.sortAsc = true;          // Réinitialise vers l'ordre croissant pour une nouvelle colonne
            }
          },

          // Centralise le filtrage ET le tri alphabétique
            triContacts() {
            // 1. Filtrage lié à la recherche
            let result = this.contacts;
            if (this.search) {
              const term = this.search.toLowerCase();
              result = result.filter(contact => 
                contact.firstname.toLowerCase().includes(term) ||
                contact.lastname.toLowerCase().includes(term) ||
                contact.email.toLowerCase().includes(term)
              );
            }

            // 2. Tri alphabétique (localeCompare prend en compte les accents comme é, à, etc.)
            return result.sort((a, b) => {
              let modifier = this.sortAsc ? 1 : -1;
              let stringA = a[this.sortKey].toLowerCase();
              let stringB = b[this.sortKey].toLowerCase();
              
              return stringA.localeCompare(stringB) * modifier;
            });
          },

          saveToLocalStorage() {
            localStorage.setItem('contacts', JSON.stringify(this.contacts));
          }
        };
      }
