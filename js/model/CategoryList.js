"use strict"

export{CategoryList}
import {Project} from "./Project.js";
import {Category} from "./Category.js";

const DEFAULT_DATA = {
    projects: [
        {
            id: "0",
            name: "p1",
            code: "console.log(\"hello world!\")\r\nlet a = 5\r\nlet b = 5\r\nconsole.log(\"Result: \" + a + b)\r\nconsole.log(\"Hello\")",
            language: "63",
            input: "",
            result: "hello world!\nResult: 55\n"
        },
        {
            id: "1",
            name: "p2",
            code: "print(\"Your input:\" + input());",
            language: "71",
            input: "\"Finally works\"",
            result: ""
        }
    ],
    categories: [
        {
            id: "0",
            name: "First Cat",
            projectIds: ["0", "1"]
        }
    ]
};

let nextProjectId = 0;
let nextCategoryId = 0;

function updateNextProjectId(id) {
    const numericId = Number(id);
    if (!Number.isNaN(numericId) && numericId >= nextProjectId) {
        nextProjectId = numericId + 1;
    }
}

function updateNextCategoryId(id) {
    const numericId = Number(id);
    if (!Number.isNaN(numericId) && numericId >= nextCategoryId) {
        nextCategoryId = numericId + 1;
    }
}

function  CategoryList(judgeService) {
    this.judgeService = judgeService
    this.list = []
}

CategoryList.prototype.addCat = function (c) {
    if (c && c.getCategoryId() !== null) {
        updateNextCategoryId(c.getCategoryId());
    }
    this.list.push(c)
}

CategoryList.prototype.addProject = function (catId, project) {
    const category = this.getCategoryById(catId);
    if (category !== null) {
        category.add(project)
    }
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

CategoryList.prototype.deleteByCategoryId = function (id) {
    for(let i = 0; i<this.list.length; i++) {
        if(this.list[i].getCategoryId() === String(id)) {
            this.list.splice(i, 1);
            break;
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
    const category = this.getCategoryById(catId);
    if (category !== null) {
        category.deleteByProjectId(projectId)
    }
}

CategoryList.prototype.saveProject = function (project, callback) {
    if (project.getProjectId() === null) {
        project.setProjectId(String(nextProjectId++));
    } else {
        updateNextProjectId(project.getProjectId());
    }

    callback();
}

CategoryList.prototype.deleteProjectById = function (id, callback) {
    for (let category of this.list) {
        if (category.getProjectById(id) !== null) {
            category.deleteByProjectId(id);
            break;
        }
    }

    callback()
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
    if (category.getCategoryId() === null) {
        category.setCategoryId(String(nextCategoryId++));
    } else {
        updateNextCategoryId(category.getCategoryId());
    }

    callback();
}

CategoryList.prototype.deleteCategoryById = function (id, callback) {
    this.deleteByCategoryId(id);

    callback()
}

// Lokale Startdaten statt json-server
CategoryList.prototype.init = function (callback) {
    this.list = [];
    nextProjectId = 0;
    nextCategoryId = 0;

    const projectMap = new Map();

    DEFAULT_DATA.projects.forEach(data => {
        const project = Project.fromJSON(data);
        projectMap.set(project.getProjectId(), project);
        updateNextProjectId(project.getProjectId());
    });

    DEFAULT_DATA.categories.forEach(data => {
        const category = Category.fromJSON(data, projectMap);
        this.addCat(category);
    });

    callback();
}