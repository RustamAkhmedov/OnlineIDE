"use strict"

export {ViewHandler}

import {Category} from "../model/Category.js";
import {Project} from "../model/Project.js";
import {supportedLanguages} from "../main.js";

function changeAnimation() {
    const flash = document.getElementById("click-flash");

    flash.classList.add("show");

    setTimeout(() => {
        flash.classList.remove("show");
    }, 250); // Dauer der Animation
}

function ViewHandler(model, input, output, languageSelect, projectSelect, categoryList) {
    this.model = model;

    // html elements
    this.input = document.getElementById(input)
    this.output = document.getElementById(output)
    this.language = document.getElementById(languageSelect)
    this.project = document.getElementById(projectSelect)
    this.categoryList = document.getElementById(categoryList)

    // id für die CRUD sachen
    this.currentProjectId = -1;
    this.currentCategoryId = -1;
}

//----------------------Binding--------------------------
ViewHandler.prototype.bind = function (categoryAdd, newProject, deleteProject, run, save, darkmode) {

    // bind darkmode
    document.getElementById(darkmode).onclick = () => {
        // dark mode für alles
        document.body.classList.toggle('dark');

        // dark mode für monaco editor
        if (document.body.classList.contains('dark')) {
            monaco.editor.setTheme("vs-dark");
            document.getElementById("mode-toggle").textContent = "☀️";
        } else {
            monaco.editor.setTheme("vs-light");
            document.getElementById("mode-toggle").textContent = "🌙";
        }
    }

    // bind + category
    document.getElementById(categoryAdd).onclick =  () => {
        let name = prompt("Please input your category name")
        // zu der CategoryList (Model) neue kategorie adden
        let cat = new Category(name)
        this.model.saveCategory(cat, () => {
            this.model.addCat(cat);
            this.renderCategories();
        })
    }

    // bind new Project
    document.getElementById(newProject).onclick =  () => {
        let name = prompt("Please input your project name")
        // zu derzeitigen Kategorie neuerstelltes leeres projekt hinzufügen
        let project = new Project(name)
        this.model.saveProject(project, () => {
            let cat = this.model.getCategoryById(this.currentCategoryId);
            this.model.addProject(this.currentCategoryId, project)
            this.model.saveCategory(cat, () => {
                this.renderProjects();
            });
        })
    }

    // bind delete Project
    document.getElementById(deleteProject).onclick = async () => {
        const category = this.model.getCategoryById(this.currentCategoryId);

        // Löschen, dann callback, dann Cats updaten, dann rendern
        this.model.deleteProjectById(this.currentProjectId, () => {
            category.deleteByProjectId(this.currentProjectId);

            // category neu schreiben, damit die id aktuell sind
            this.model.saveCategory(category, () => {
                this.currentProjectId = -1;
                this.renderProjects();
            })
        })
    }

    // bind run
    document.getElementById(run).onclick = async () => {
        //service
        let project = this.model.getProjectById(this.currentCategoryId, this.currentProjectId);

        if(project !== null) {

            if(project.getCode() !== "" && Number(project.getLanguage()) !== -1) {
                this.model.runProject(project, () => {
                    this.renderProject();
                })
            } else {
                alert("Error! Check Your Input")
            }

        } else {
            alert("Error; Select the project you want to run!")
        }
    }

    // bind save
    document.getElementById(save).onclick = async () => {
        //service

        // projekt lokal ändern
        let project = this.model.getProjectById(this.currentCategoryId, this.currentProjectId);
        if(project !== null) {
            project.setCode( window.editor.getModel().getValue() )
            project.setInput(this.input.value);
            project.setLanguage(this.language.value)

            this.model.saveProject(project, () => {})
        } else {
            alert("Error; Select the project you want to run!")
        }
    }

    // bind language change
    this.language.onchange = async () => {
            let project = this.model.getProjectById(this.currentCategoryId, this.currentProjectId)

            // Sprache setzen
            project.setLanguage(this.language.value);

            // Änderung speichern
            this.model.saveProject(project, () => {
                // ui aktualisieren
                this.renderProject();
                changeAnimation();
            })
    }

    // bind project change
    this.project.onchange = () => {
        // currentproject auf das option aus dem select setzen
        this.currentProjectId = String(this.project.value);
        this.renderProject();

        changeAnimation()
    }
}

//----------------------Rendering--------------------------
ViewHandler.prototype.renderProject = function () {
    // derzeit ausgewähltes Projekt auswählen
    let project = this.model.getProjectById(this.currentCategoryId, this.currentProjectId)
    let lang = supportedLanguages[project.getLanguage()];

    // editor umstellen auf die Sprache, & Code einfügen
    monaco.editor.setModelLanguage(window.editor.getModel(), lang);
    window.editor.getModel().setValue(project.getCode());

    // input & Output befüllen
    this.input.value =  project.getInput()
    this.input.placeholder = "Input"

    this.output.value = project.getResult()
    this.output.placeholder = "Output"

    // code box sichtbar machen
    document.getElementById("code-box").style.visibility = "visible";

    this.renderLanguages()
}

ViewHandler.prototype.renderLanguages = function () {
    // languageSelect
    // befüllen mit den supported languages
    this.language.innerHTML = `<option value="-1" disabled selected>language</option>`
    for (let lang in supportedLanguages) {
        this.language.innerHTML += `<option value="${lang}">${supportedLanguages[lang]}</option>`
    }

    // die language auf current projekt language setzen
    this.language.value = this.model.getCategoryById(this.currentCategoryId).getProjectById(this.currentProjectId).getLanguage();
}

ViewHandler.prototype.renderProjects = function () {
    //projectSelect
    this.project.innerHTML = `<option value="-1" disabled selected>projects</option>`;
    // length von der Category

    if(this.model.getCategoryById(this.currentCategoryId)) {
        let length = this.model.getCategoryById(this.currentCategoryId).getCategoryLength();
        if(length === 0) {
            document.getElementById("code-box").style.visibility = "hidden"
        }

        // Select für die Projekte befüllen
        for(let i = 0; i< length; i++ ) {
            let projectElement = this.model.getCategoryById(this.currentCategoryId).getByIndex(i);
            this.project.innerHTML += `<option value="${projectElement.getProjectId()}">${projectElement.getName()}</option>`
        }

        this.language.innerHTML = `<option value="-1" disabled selected>language</option>`

        if(this.currentProjectId !== -1) {
            document.getElementById("code-box").style.visibility = "visible";
        } else {
            document.getElementById("code-box").style.visibility = "hidden";
        }
    }
}

ViewHandler.prototype.renderCategories = function () {
    this.categoryList.innerHTML = "";

    // rendering categories
    for(let i = 0; i<this.model.getCategoryListLength(); i++) {
        let categoryElement = this.model.getCategoryByIndex(i);
        this.categoryList.innerHTML += `
            <div class="delete-container" data-id=${categoryElement.getCategoryId()}>
                <p>${categoryElement.getName()}</p>
                <button class="delete-btn" data-id="${categoryElement.getCategoryId()}">🗑️</button>
            </div>`
    }

    // category change handler
    let categories = this.categoryList.querySelectorAll(".delete-container");
    for (let category of categories) {
        category.onclick = () => {

            // alle kategorien unaktiviert machen
            this.categoryList.querySelectorAll(".category-active")
                .forEach(el => el.classList.remove("category-active"));

            // angeklickte kategorie aktiv machen
            category.classList.add("category-active");
            this.currentCategoryId = String(category.dataset.id)

            // bei neu angeklickter kategorie, kein Projekt ausgewählt
            this.currentProjectId = -1;

            // neu rendering
            // if falls es keine kategorie mehr gibt
            if(categories.length > 0) {
                this.renderProjects()
            }

            // code editor hidden, weil kein projekt ausgewählt
            document.getElementById("code-box").style.visibility = "hidden";
            // navbar kann jetzt generiert werden
            document.getElementById("code").style.visibility = "visible";
        }
    }

    // delete button handler
    let buttons = this.categoryList.querySelectorAll(".delete-btn");
    for (let btn of buttons) {
        btn.onclick = (event) => {
            // event zum aufhalten vom eventaufruf vom div
            event.stopPropagation();

            let id = String(btn.dataset.id)
            let category = this.model.getCategoryById(id)

            // Alle Projekte der Kategorie löschen
            for (let p of category.projects) {
                this.model.deleteProjectById(p.getProjectId(), () => {
                    this.model.deleteProjectByIdLocal(category.getCategoryId(), p.getProjectId())
                })
            }

            // deleting local and on server
            this.model.deleteCategoryById(category.getCategoryId(), () => {
                this.model.deleteByCategoryId(id)

                // in case of deleting selected category
                if(this.currentCategoryId === String(btn.dataset.id)) {
                    // currentId auf -1, weil nix ausgewählt ist
                    this.currentCategoryId = -1;
                    // navbar verstecken
                    document.getElementById("code-box").style.visibility = "hidden";
                    document.getElementById("code").style.visibility = "hidden";
                }

                this.renderCategories();
            })
        }
    }
}