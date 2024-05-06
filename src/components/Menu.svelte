<script>
    let isOpen = false;
  
    function toggleMenu() {
      isOpen = !isOpen;
    }
  </script>
  
  <style>
    .sidebar {
      position: fixed;
      top: 0;
      left: 0;
      bottom: 0;
      width: 200px;
      background-color: #333;
      color: white;
      padding: 20px;
      transition: transform 0.3s ease-in-out;
      transform: translateX(-100%);
    }
  
    .sidebar.open {
      transform: translateX(0);
    }
  
    .overlay {
      position: fixed;
      top: 0;
      left: 0;
      bottom: 0;
      right: 0;
      background-color: rgba(0, 0, 0, 0.5);
      z-index: 999;
      display: none;
    }
  
    .overlay.open {
      display: block;
    }
  </style>
  
  <button on:click={toggleMenu}>Toggle Menu</button>
  
  <div class="{isOpen ? 'sidebar open' : 'sidebar'}">
    <h2>Shred Hub</h2>
    <ul>
      <li><a href="/">Item 1</a></li>
      <li><a href="/">Item 2</a></li>
      <li><a href="/">Item 3</a></li>
    </ul>
  </div>
  
  <button class="{isOpen ? 'overlay open' : 'overlay'}" on:click={toggleMenu}></button>
  