function showImagePreview(url) {
    let modal = document.getElementById("imagePreviewModal");
    let modalImg = document.getElementById("imagePreviewImg");

    if (!modal) {
        modal = document.createElement("div");
        modal.id = "imagePreviewModal";
        modal.style.position = "fixed";
        modal.style.top = "0";
        modal.style.left = "0";
        modal.style.width = "100%";
        modal.style.height = "100%";
        modal.style.background = "rgba(0,0,0,0.8)";
        modal.style.display = "flex";
        modal.style.justifyContent = "center";
        modal.style.alignItems = "center";
        modal.style.zIndex = "9999";
        modal.onclick = function () { modal.style.display = "none"; };

        modalImg = document.createElement("img");
        modalImg.id = "imagePreviewImg";
        modalImg.style.maxWidth = "90%";
        modalImg.style.maxHeight = "90%";
        modalImg.style.borderRadius = "10px";
        modal.appendChild(modalImg);

        document.body.appendChild(modal);
    }

    modalImg.src = url;
    modal.style.display = "flex";
}
