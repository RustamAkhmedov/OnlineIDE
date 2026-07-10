"use strict"

export{CategoryList}
import {Project} from "./Project.js";
import {Category} from "./Category.js";

function  CategoryList(crudService, judgeService) {
    this.crudService = crudService
    this.judgeService = judgeService
    this.list = []
}

CategoryList.prototype.addCat = function (c) {
    this.list.push(c)
}

CategoryList.prototype.addProject = function (catId, project) {
    this.getCategoryById(catId).add(project)
}

CategoryList.prototype.getCategoryListLength = function () {
    return this.list.length;
}

CategoryList.prototype.getCategoryById = function (id) {
    for( let elem of this.list) {
        if(elem.getCategoryId() === id) {
            return elem;
        }
    }
    return null;
}

CategoryList.prototype.deleteByCategoryId = function (index) {
    for(let i = 0; i<this.list.length; i++) {
        if(this.list[i].getCategoryId() === String(index)) {
            this.list.splice(i, 1);
        }
    }
}

CategoryList.prototype.getCategoryByIndex = function (i) {
    return this.list[i]
}

CategoryList.prototype.deleteByIndex = function (index) {
    this.list.splice(index, 1)
}

CategoryList.prototype.getProjectById = function (catId, projectId) {
    return this.getCategoryById(catId).getProjectById(projectId);
}

CategoryList.prototype.deleteProjectByIdLocal = function (catId, projectId) {
    this.getCategoryById(catId).deleteByProjectId(projectId)
}

CategoryList.prototype.saveProject = function (project, callback) {
    if (project.id === null) {
        this.crudService.createProject(project, (res) => {
            project.setProjectId(res.id)   // id vom server nehmen
            callback()
        });
    } else {
        this.crudService.updateProject(project, () => {callback()} );
    }
}

CategoryList.prototype.deleteProjectById = function (id, callback) {
    this.crudService.deleteProject(id, () => {
        callback()
    });

}

CategoryList.prototype.runProject = function (project, callback) {
    this.judgeService.run(project, (res) => {
        if (res.stdout) {
            project.result = res.stdout
        } else {
            project.result = "Error!"
        }
        callback()
    })
}

CategoryList.prototype.saveCategory = function (category, callback) {
    if (category.id === null) {
        this.crudService.createCategory(category, (res) => {
            category.setCategoryId(res.id) ;   // id vom server nehmen
            callback()
        });
    } else {
        this.crudService.updateCategory(category, () => {callback()});
    }
}

CategoryList.prototype.deleteCategoryById = function (id, callback) {
    return this.crudService.deleteCategory(id, () => {
        callback()
    });
}

// Async, damit main wartet bis alles initialisiert ist.
CategoryList.prototype.init = function (callback) {
    this.crudService.getProjects((projects) => {
        let projectMap = new Map(
            projects.map(p => [String(p.id), Project.fromJSON( p)])
        )
        this.crudService.getCategories((categories) => {
            categories.forEach(cat => {
                this.addCat(Category.fromJSON(cat, projectMap));
            })
            callback()
        })
    })
}