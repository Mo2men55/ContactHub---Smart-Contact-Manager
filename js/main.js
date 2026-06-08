const totalContacts = document.getElementById('totalcount');
const totalFav = document.getElementById('totalFav');
const totalEmg = document.getElementById('totalEmg');


const form = document.getElementById('form');
const img = document.getElementById('upload-photo');
const fullName = document.getElementById('fullName');
const phone = document.getElementById('phone');
const email = document.getElementById('email');
const address = document.getElementById('address');
const group = document.getElementById('group');
const notes = document.getElementById('notes');
const isFav = document.getElementById('isFav');
const isEmg = document.getElementById('isEmg');
const cancleBtn = document.getElementById('cancleBtn');
const addBtn = document.getElementById('addBtn');
const Update = document.getElementById('Update');
const deleteBtn = document.getElementById('deleteBtn');
const changeBtn = document.getElementById('changeBtn');
const favBtn = document.getElementById('favBtn');
const FavoriteLogo = document.getElementById('FavoriteLogo');
const emgLogo = document.getElementById('emgLogo');
const emgBtn = document.getElementById('emgBtn');
const search = document.getElementById('search');
const allContactsList = document.getElementById('allContactsList');
const favoritesList = document.getElementById('favoritesList');
const emergencyList = document.getElementById('emergencyList');


let contacts = JSON.parse(localStorage.getItem('contact')) || [];
let fav = JSON.parse(localStorage.getItem('favo')) || [];
let emg = JSON.parse(localStorage.getItem('emrg')) || [];
let searchList = [];



Display(contacts);
DisplayFav();
DisplayEmg();

let imageUpdate;
let phoneUpdate;


function addcontact() {


    if (validation(fullName) && validation(phone) && validation(email) && !IsDuplicated(phone.value)) {

        let imageName = ``;
        if (img.files.length == 0) {
            const name = fullName.value.trim().split(" ");
            const first = name[0][0].toUpperCase()
            const last = name[name.length - 1][0].toUpperCase()
            imageName = first + last;
        }
        else {
            imageName = `/images/${img.files[0].name}`
        }
        const contact = {
            img: imageName,
            fullName: fullName.value.trim(),
            phone: phone.value,
            email: email.value.trim(),
            address: address.value.trim(),
            group: group.value,
            notes: notes.value.trim(),
            isFav: isFav.checked,
            isEmg: isEmg.checked

        }
        contacts.push(contact);
        saveToLocalStorage('contact', contacts);
        Display(contacts);

        if (contact.isFav) {
            fav.push(contact);
            saveToLocalStorage('favo', fav);
            DisplayFav();
        }

        if (contact.isEmg) {
            emg.push(contact);
            saveToLocalStorage('emrg', emg);
            DisplayEmg();
        }


        clearForm();
        closeForm();

    }
}

function getDataToForm(phoneN, ele) {
    addBtn.classList.toggle("d-none")
    Update.classList.toggle("d-none")
    const contact = contacts.find((con) => con.phone == phoneN)
    fullName.value = contact.fullName;
    phone.value = contact.phone;
    email.value = contact.email;
    group.value = contact.group;
    notes.value = contact.notes;
    isFav.checked = contact.isFav;
    isEmg.checked = contact.isEmg;
    imageUpdate = contact.img;
    phoneUpdate = contact.phone;
}

function updatecontact() {
    const indexContact = contacts.findIndex((con) => con.phone == phoneUpdate)
    const indexFav = fav.findIndex((con) => con.phone == phoneUpdate)
    const indexEmg = emg.findIndex((con) => con.phone == phoneUpdate)

    if (validation(fullName) && validation(phone) && validation(email)) {

        let imageName = ``;
        if (img.files.length == 0) {
            const isExistImg = imageUpdate.includes('/')
            if (isExistImg) {
                imageName = imageUpdate;
            }
            else {
                const name = fullName.value.trim().split(" ");
                const first = name[0][0].toUpperCase()
                const last = name[name.length - 1][0].toUpperCase()
                imageName = first + last;
            }

        }
        else {
            imageName = `/images/${img.files[0].name}`
        }
        const contact = {
            img: imageName,
            fullName: fullName.value.trim(),
            phone: phone.value,
            email: email.value.trim(),
            address: address.value.trim(),
            group: group.value,
            notes: notes.value.trim(),
            isFav: isFav.checked,
            isEmg: isEmg.checked

        }
        contacts[indexContact] = contact
        saveToLocalStorage('contact', contacts)
        Display(contacts)
        if (contact.isFav) {
            if (indexFav != -1) {
                fav[indexFav] = contact;
            } else {
                fav.push(contact);
            }
        } else {
            if (indexFav != -1) {
                fav.splice(indexFav, 1);
            }
        }
        saveToLocalStorage('favo', fav);
        DisplayFav();


        if (contact.isEmg) {
            if (indexEmg != -1) {
                emg[indexEmg] = contact;
            } else {
                emg.push(contact);
            }
        } else {
            if (indexEmg != -1) {
                emg.splice(indexEmg, 1);
            }
        }
        saveToLocalStorage('emrg', emg);
        DisplayEmg();
        addBtn.classList.toggle("d-none")
        Update.classList.toggle("d-none")
        clearForm()
        closeForm()
    }
}
function DisplayEmg(params) {
    totalEmg.innerHTML = `${emg.length}`

    if (emg.length == 0) {
        emergencyList.innerHTML = `<span class="text-muted font-p2 ">No emergency contacts</span>`
        return;
    }
    var cartons = ``
    for (let i = 0; i < emg.length; i++) {
        cartons += `<div class="mini-contact-item emg">
                <div class="d-flex align-items-center">
                     ${emg[i].img.includes('/') ? `<img src="${emg[i].img}" alt="User" class="rounded-circle w-25 me-2 d-block">` : ` <div class="logo d-flex justify-content-center align-items-center fw-bold rounded-circle me-2 orange" >${emg[i].img}
                    
                  </div>`}
                  <div>
                    <h6 class="mb-0 small fw-bold">${emg[i].fullName}</h6>
                    <small class="text-muted font-p">${emg[i].phone}</small>
                  </div>
                </div>
                 <button class="action-btn btn-heart" style="width: 30px; height: 30px;"><i
                  class="fa-solid fa-phone small"></i></button>
                </div>
                
`

    }
    emergencyList.innerHTML = cartons;

    totalEmg.innerHTML = `${emg.length}`
}

function DisplayFav(params) {
    totalFav.innerHTML = `${fav.length}`

    if (fav.length == 0) {
        favoritesList.innerHTML = `<span class="text-muted font-p2">No favorites yet</span>`
        return;
    }
    var cartons = ``
    for (let i = 0; i < fav.length; i++) {
        cartons += `<div class="mini-contact-item fav">
                <div class="d-flex align-items-center">
                  ${fav[i].img.includes('/') ? `<img src="${fav[i].img}" alt="User" class="rounded-circle w-25 me-2 d-block">` : ` <div class="logo d-flex justify-content-center align-items-center fw-bold rounded-circle me-2 orange" >${fav[i].img}
                    
                  </div>`}
                    <div>
                    <h6 class="mb-0 small fw-bold">${fav[i].fullName}</h6>
                    <small class="text-muted" style="font-size: 0.7rem;">${fav[i].phone}</small>
                  </div>
                </div>
                <button class="action-btn btn-call w-auto"><i class="fa-solid fa-phone small"></i></button>
              </div>
`

    }
    favoritesList.innerHTML = cartons;
    totalFav.innerHTML = `${fav.length}`

}

function addFav(phoneN, ele) {

    var contact = contacts.find((con) => con.phone == phoneN)
    contact.isFav = true;
    saveToLocalStorage('contact', contacts)
    ele.classList.toggle('active')
    fav.push(contact);
    saveToLocalStorage('favo', fav)
    DisplayFav();
    Display(contacts);

}

function removeFav(phoneN, ele) {

    var contact = contacts.find((con) => con.phone == phoneN)
    contact.isFav = false;
    saveToLocalStorage('contact', contacts)
    Display(contacts);
    ele.classList.toggle('active')
    const index = fav.findIndex((fav) => fav.phone == phoneN)
    fav.splice(index, 1);
    saveToLocalStorage('favo', fav)
    DisplayFav();
}

function addEmg(phoneN, ele) {



    var contact = contacts.find((con) => con.phone == phoneN)
    contact.isEmg = true;
    saveToLocalStorage('contact', contacts)
    Display(contacts);
    ele.classList.toggle('active')
    emg.push(contact);
    saveToLocalStorage('emrg', emg)
    DisplayEmg();
}

function removeEmg(phoneN, ele) {

    var contact = contacts.find((con) => con.phone == phoneN)
    contact.isEmg = false;
    saveToLocalStorage('contact', contacts)
    Display(contacts);
    ele.classList.toggle('active')
    const index = emg.findIndex((emg) => emg.phone == phoneN)
    emg.splice(index, 1);
    saveToLocalStorage('emrg', emg)
    DisplayEmg();

}


function Delete(phoneN) {
    var contactsNew = contacts.filter((con) => con.phone != phoneN)
    contacts = contactsNew;
    saveToLocalStorage('contact', contacts)
    Display(contacts);


    var favNew = fav.filter((con) => con.phone != phoneN)
    fav = favNew;
    saveToLocalStorage('favo', fav)
    DisplayFav();


    var emgNew = emg.filter((con) => con.phone != phoneN)
    emg = emgNew;
    saveToLocalStorage('emrg', emg)
    DisplayEmg();


}


function Display(contacts) {
    totalContacts.innerHTML = `${contacts.length}`


    if (contacts.length == 0) {
        allContactsList.innerHTML = ` <div class="d-flex flex-column gap-2 justify-content-center align-items-center colorF">

                <div class="bg-NotFound d-flex justify-content-center align-items-center ">
              <i class="fa-solid fa-address-book fa-lg "></i>
            </div>
            <h6>No contacts found</h6>
            <p class="lead text-muted font-p2">Click "Add Contact" to get started</p>
              </div>
              `
        return;
    }
    let cartona = ` `
    for (let i = 0; i < contacts.length; i++) {

        cartona += `<div class="col-lg-6 col-md-12">
                <div class="main-contact-card">
                  <div class="d-flex align-items-center mb-3 gap-3">
                    <div class="position-relative photo-user rounded-circle d-flex justify-content-center align-items-center bg-main fw-bold">
                      ${contacts[i].img.includes('/') ? `<img src="${contacts[i].img}" alt="User" class="rounded-circle w-100 d-block">` : contacts[i].img}
                      ${contacts[i].isFav ? `<span id="FavoriteLogo" class=" position-absolute top-0 end-0 badge rounded-circle bg-warning p-1">
                        <i class="fa-solid fa-star fa-sm" "></i>
                        </span>` : ' '}
                        ${contacts[i].isEmg ? `<span
                          id="emgLogo" class=" position-absolute bottom-0 end-0 badge rounded-circle bg-danger p-1">
                          <i class="fa-solid fa-heart-pulse fa-sm"></i>
                      </span>` : ' '}
                        
                    </div>
                    <div>
                      <h6 class="mb-1 fw-bold">${contacts[i].fullName}</h6>
                      <div class="d-flex align-items-center text-muted small">
                        <div class="info-icon bg-phone" style="width: 20px; height: 20px; font-size:0.6rem;"><i
                            class="fa-solid fa-phone"></i></div>
                        ${contacts[i].phone}
                      </div>
                    </div>
                  </div>
    
                  <div class="mb-3">
                    <div class="d-flex align-items-center mb-2 text-muted small">
                      <div class="info-icon bg-email"><i class="fa-solid fa-envelope"></i></div>
                      ${contacts[i].email}
                    </div>
                    <div class="d-flex align-items-center text-muted small">
                      <div class="info-icon bg-location"><i class="fa-solid fa-location-dot"></i></div>
                      ${contacts[i].address}
                    </div>
                  </div>
    
                  <div class="mb-3 gap-2 d-flex">
                    <span class="contact-tag tag-friends">${contacts[i].group}</span>
                    ${contacts[i].isEmg ? `<span class="contact-tag tag-emergency"><i class="fa-solid fa-heart-pulse"></i> Emergency</span>` : ''}
                        </div>

                        <hr class="text-muted opacity-25">

                        <div class="d-flex justify-content-between align-items-center">
                        <div class="d-flex gap-2">
                        <button class="action-btn btn-call"><i class="fa-solid fa-phone"></i></button>
                        <button class="action-btn btn-msg"><i class="fa-solid fa-envelope"></i></button>
                        </div>
                        <div class="d-flex gap-1">
                      ${contacts[i].isFav ? `<button onclick=" removeFav('${contacts[i].phone}',this)" class="action-btn  active" id="favBtn" ><i class="fa-solid fa-star"></i></button>` : `<button class="action-btn btn-action-light" id="favBtn" onclick=" addFav('${contacts[i].phone}',this)"><i class="fa-solid fa-star"></i></button>`}
                      ${contacts[i].isEmg ? `<button class="action-btn active" onclick=" removeEmg('${contacts[i].phone}',this)"  id="emgBtn"><i class="fa-solid fa-heart-pulse"></i></button>` : `<button class="action-btn btn-action-light" onclick=" addEmg('${contacts[i].phone}',this)" id="emgBtn"><i class="fa-solid fa-heart-pulse"></i></button>`}
                      <button type="button" class="action-btn btn-action-light" id="changeBtn" data-bs-toggle="modal"
                      data-bs-target="#exampleModal" onclick="getDataToForm('${contacts[i].phone}',this)"><i
                      class="fa-solid fa-pen"></i></button>
                      <button class="action-btn btn-action-light" id="deleteBtn" onclick="Delete('${contacts[i].phone}')"><i
                      class="fa-solid fa-trash"></i></button>
                      </div>
                      </div>
                      </div>
                      </div>
                      `
    }
    totalContacts.innerHTML = `${contacts.length}`

    allContactsList.innerHTML = cartona;




}
function searchContact(ele) {
    let value = ele.value.trim().toLowerCase();
    searchList = contacts.filter((con) => con.phone.includes(value) || con.fullName.toLowerCase().includes(value) || con.email.toLowerCase().includes(value))


    Display(searchList)
}

function closeForm() {
    const exampleModal = document.getElementById('exampleModal')
    const x = bootstrap.Modal.getInstance(exampleModal)
    x.hide();
}

function saveToLocalStorage(name, list) {
    localStorage.setItem(name, JSON.stringify(list));
}

function clearForm() {
    fullName.value = '';
    phone.value = '';
    email.value = '';
    group.value = '';
    notes.value = '';
    isFav.checked = false;
    isEmg.checked = false;


}

function validation(input) {
    const regex = {
        fullName: /^[A-Z]{1}[^ ]+ [A-Z]{1}[^ ]+$/,
        phone: /^(\+201|01|00201)[0-2,5]{1}[0-9]{8}/,
        email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
    }
    const massages = {
        fullName: 'Must be start Capital litter',
        phone: 'Must be Egyption phone',
        email: 'must have @'
    }
    if (input.value.trim() == "") {
        Swal.fire({
            icon: "error",
            title: `Missing ${input.id}`,
            text: `Please enter a ${input.id} for the contact!`

        });
        return false;
    }
    if (!regex[input.id].test(input.value)) {
        Swal.fire({
            icon: "error",
            title: `InValid ${input.id}`,
            text: `${massages[input.id]}`

        });
        return false;

    }
    return true;

}

function IsDuplicated(phone) {
    const isDuplicate = contacts.find((con) => con.phone == phone);

    if (Boolean(isDuplicate)) {
        Swal.fire({
            icon: "error",
            title: `Duplicate Phone Number`,
            text: `A contact with this phone number already exists`

        });
    }

    return Boolean(isDuplicate);

}







