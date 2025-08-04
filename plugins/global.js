export default (context, inject) => {
  const decimalFormat = (evt) => {
    evt = evt ? evt : window.event;
    let expect = evt.target.value.toString() + evt.key.toString();

    if (!/^[-+]?[0-9]*\.?[0-9]*$/.test(expect)) {
      evt.preventDefault();
    } else {
      return true;
    }
  };

  const intFormat = (evt) => {
    evt = evt ? evt : window.event;
    const charCode = evt.which ? evt.which : evt.keyCode;
    const charStr = String.fromCharCode(charCode);

    if (!/^[0-9+-]$/.test(charStr)) {
      evt.preventDefault();
    }
  };

  const dateFormat = (date) => {
    let day = date.getDate();
    let month = String(date.getMonth() + 1).padStart(2, "0");
    let year = date.getFullYear();

    return `${day}-${month}-${year}`;
  };

  const currentDate = (withFormat = true) => {
    var tzoffset = new Date().getTimezoneOffset() * 60000;
    var localISOTime = new Date(Date.now() - tzoffset)
      .toISOString()
      .slice(0, -1);

    return withFormat ? localISOTime.split("T")[0] : localISOTime;
  };

  const filterPerfectMatch = (value, search) => {
    return value != null && value == search;
  };

  const getAge = (dateString) => {
    var today = new Date();
    var birthDate = new Date(dateString);
    var age = today.getFullYear() - birthDate.getFullYear();
    var m = today.getMonth() - birthDate.getMonth();

    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  const getType = (age) => {
    let type = null;

    if (age >= 0 && age < 6) {
      type = 3;
    } else if (age > 6 && age < 18) {
      type = 2;
    } else {
      type = 1;
    }

    return type;
  };

  const monthDiff = (d1, d2) => {
    var months;

    d1 = new Date(d1);
    d2 = new Date(d2);

    months = (d2.getFullYear() - d1.getFullYear()) * 12;
    months -= d1.getMonth();
    months += d2.getMonth();

    return months <= 0 ? 0 : months;
  };

  const daysDiff = (d1, d2) => {
    d1 = new Date(d1);
    d2 = new Date(d2);

    const diffInDays = Math.floor(
      (d1 - d2) / (1000 * 60 * 60 * 24)
    );

    return diffInDays
  };

  const fortnightDiff = (d1, d2) => {
    var fortnights;

    d1 = new Date(d1);
    d2 = new Date(d2);

    fortnights = (d2.getTime() - d1.getTime()) / 1000;
    fortnights /= 60 * 60 * 24 * 15;

    return Math.abs(Math.floor(fortnights));
  };

  const weekDiff = (d1, d2) => {
    var weeks;

    d1 = new Date(d1);
    d2 = new Date(d2);

    weeks = (d2.getTime() - d1.getTime()) / 1000;
    weeks /= 60 * 60 * 24 * 7;

    return Math.abs(Math.floor(weeks));
  };

  const handleLink = (link) => {
    // Crear un elemento de texto temporal
    const tempElement = document.createElement("textarea");
    tempElement.value = link;
    document.body.appendChild(tempElement);

    // Seleccionar y copiar el texto al portapapeles
    tempElement.select();
    document.execCommand("copy");

    // Eliminar el elemento temporal
    document.body.removeChild(tempElement);
  };

  const downloadFile = (data, name, type) => {
    const blob = new Blob([data], { type: type });
    const url = window.URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = name;
    document.body.appendChild(link);

    link.click();
    window.URL.revokeObjectURL(url);
  };

  const downloadFileWithUrl = (url, filename) => {
    fetch(url)
      .then((response) => response.blob())
      .then((blob) => {
        const link = document.createElement("a");
        link.href = window.URL.createObjectURL(blob);
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      })
      .catch((error) => console.error("Error downloading file:", error));
  };

  const hideUserWayPlugin = (shouldHide) => {
    const userwayIcon = document.getElementById('userwayAccessibilityIcon');

    if (userwayIcon) {
      userwayIcon.style.display = shouldHide ? 'none' : '';
    }
  };

  const hideGoogleTranslatePlugin = (shouldHide) => {
    if (document.cookie.includes('googtrans=')) {
      document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
      location.reload();
    }
  };

  const formatCurrency = (value) => {
    if (value === null || value === undefined) return '';

    return parseFloat(value).toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  }

  const filterBudget = (item, query) => {
    if (!query) return true;
    const searchQuery = query.toLowerCase();
    return (
      item.code.toString().toLowerCase().includes(searchQuery) ||
      item.name.toLowerCase().includes(searchQuery)
    );
  }
  
  const filterPlaces = (item, query) => {
    if (!query) return true;
    const searchQuery = query.toLowerCase();
    return (
      item.key.toString().toLowerCase().includes(searchQuery) ||
      item.name.toLowerCase().includes(searchQuery)
    );
  }

  inject('hideUserWayPlugin', hideUserWayPlugin);
  inject('hideGoogleTranslatePlugin', hideGoogleTranslatePlugin);
  inject("decimalFormat", decimalFormat);
  inject("downloadFile", downloadFile);
  inject("downloadFileWithUrl", downloadFileWithUrl);
  inject("handleLink", handleLink);
  inject("intFormat", intFormat);
  inject("formatCurrency", formatCurrency);
  inject("dateFormat", dateFormat);
  inject("currentDate", currentDate);
  inject("getAge", getAge);
  inject("getType", getType);
  inject("fortnightDiff", fortnightDiff);
  inject("monthDiff", monthDiff);
  inject("weekDiff", weekDiff);
  inject("daysDiff", daysDiff);
  inject("filterPerfectMatch", filterPerfectMatch);
  inject("filterBudget", filterBudget);
  inject("filterPlaces", filterPlaces);
};
