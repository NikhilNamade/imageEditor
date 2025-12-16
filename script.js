let filters = {
  Brightness: {
    value: 100,
    min: 0,
    max: 200,
    unit: "%",
  },
  Contrat: {
    value: 100,
    min: 0,
    max: 200,
    unit: "%",
  },
  Saturation: {
    value: 100,
    min: 0,
    max: 200,
    unit: "%",
  },
  HueRotation: {
    value: 0,
    min: 0,
    max: 360,
    unit: "deg",
  },
  Blur: {
    value: 0,
    min: 0,
    max: 20,
    unit: "px",
  },
  Grayscale: {
    value: 0,
    min: 0,
    max: 100,
    unit: "%",
  },
  Sepia: {
    value: 0,
    min: 0,
    max: 100,
    unit: "%",
  },
  Opacity: {
    value: 100,
    min: 0,
    max: 100,
    unit: "%",
  },
  Invert: {
    value: 0,
    min: 0,
    max: 100,
    unit: "%",
  },
};

const filtersContainer = document.querySelector(".filters");
const file = document.querySelector("#input-img");
const imageCanvas = document.querySelector(".image-canvas");
const canvasCtx = imageCanvas.getContext("2d");
const reset = document.querySelector("#reset-btn");
const download = document.querySelector("#download-btn");

let image = null;

function createfilterElement(name, unit = "%", value, min, max) {
  const filter = document.createElement("div");
  const p = document.createElement("p");
  const input = document.createElement("input");

  filter.classList.add("filter");
  input.type = "range";
  input.name = name;
  input.value = value;
  input.min = min;
  input.max = max;
  input.id = name

  p.textContent = name;

  filter.appendChild(p);
  filter.appendChild(input);

  input.addEventListener("input",(e)=>{
    filters[name].value = e.target.value;
    applyFilter();
  });
  return filter;
}

function createFilter(){
    Object.keys(filters).forEach((filter)=>{
    const filterElement = createfilterElement(filter,filters[filter].unit,filters[filter].value,filters[filter].min,filters[filter].max);
    filtersContainer.appendChild(filterElement);
})
}
createFilter();


file.addEventListener("change",(e)=>{
    const file = e.target.files[0];
    const img = new Image();
    const p = document.querySelector(".preview p");
    img.src = URL.createObjectURL(file);

    img.onload = ()=>{
        image = img;
        p.style.display = "none";
        imageCanvas.style.display = "inline";
        imageCanvas.width = img.width;
        imageCanvas.height = img.height;
        canvasCtx.drawImage(img,0,0);
    }
})

function applyFilter (){
    canvasCtx.clearRect(0,0,imageCanvas.width,imageCanvas.height);
    canvasCtx.filter = `
    blur(${filters.Blur.value}${filters.Blur.unit})
    brightness(${filters.Brightness.value}${filters.Brightness.unit})
    contrast(${filters.Contrat.value}${filters.Contrat.unit})
    grayscale(${filters.Grayscale.value}${filters.Grayscale.unit})
    hue-rotate(${filters.HueRotation.value}${filters.HueRotation.unit})
    invert(${filters.Invert.value}${filters.Invert.unit})
    opacity(${filters.Opacity.value}${filters.Opacity.unit})
    saturate(${filters.Saturation.value}${filters.Saturation.unit})
    sepia(${filters.Sepia.value}${filters.Sepia.unit})
    `
    canvasCtx.drawImage(image,0,0);
}

reset.addEventListener("click",()=>{
filters = {
  Brightness: {
    value: 100,
    min: 0,
    max: 200,
    unit: "%",
  },
  Contrat: {
    value: 100,
    min: 0,
    max: 200,
    unit: "%",
  },
  Saturation: {
    value: 100,
    min: 0,
    max: 200,
    unit: "%",
  },
  HueRotation: {
    value: 0,
    min: 0,
    max: 360,
    unit: "deg",
  },
  Blur: {
    value: 0,
    min: 0,
    max: 20,
    unit: "px",
  },
  Grayscale: {
    value: 0,
    min: 0,
    max: 100,
    unit: "%",
  },
  Sepia: {
    value: 0,
    min: 0,
    max: 100,
    unit: "%",
  },
  Opacity: {
    value: 100,
    min: 0,
    max: 100,
    unit: "%",
  },
  Invert: {
    value: 0,
    min: 0,
    max: 100,
    unit: "%",
  },
};
applyFilter();
filtersContainer.innerHTML = "";
createFilter();
})


download.addEventListener("click",()=>{
 let link = document.createElement("a");
 link.download = "edit-image.png"
 link.href = imageCanvas.toDataURL();
 link.click();
});