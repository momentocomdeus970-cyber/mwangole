    <script>
        // ============================================
        // FEED DE PUBLICAÇÕES - COM AS SUAS IMAGENS LOCAIS
        // ============================================
        const posts = [
            {
                id: 1,
                user: "Dona Ana (Vendedora)",
                avatar: "DA",
                location: "Mercado do Kikolo, Luanda",
                formalized: true,
                image: "tomate.webp",
                product: "Bens alimentares",
                price: "400-500 Kz/kg",
                likes: 12345,
                comments: 234,
                time: "Há 2 horas",
                description: "Tomate, cenoura e cebola colhidos do campo. Produtos frescos direto da horta!"
            },
            {
                id: 2,
                user: "Vendas de Viaturas",
                avatar: "VV",
                location: "Viana, Luanda",
                formalized: false,
                image: "carro.webp",
                product: "Venda de automóveis",
                price: "8.000.000 Kz",
                likes: 3456,
                comments: 123,
                time: "Há 5 horas",
                description: "Venda de viaturas seladas, limpo. Documentação em ordem. Aceita negociação."
            },
            {
                id: 3,
                user: "Canalização na Hora",
                avatar: "CH",
                location: "Benguela, Lobito",
                formalized: true,
                image: "canalizador.webp",
                product: "Prestação de serviços",
                price: "Preço varia conforme serviço",
                likes: 5678,
                comments: 234,
                time: "Há 1 dia",
                description: "Presto serviços de canalização para os meus clientes. Resolução rápida e eficiente."
            },
            {
                id: 4,
                user: "Iracelma dos Molhos",
                avatar: "IM",
                location: "Mercado do 30, Benguela",
                formalized: true,
                image: "Comida 1.webp",
                product: "Alimentação",
                price: "1.500 Kz o prato",
                likes: 8901,
                comments: 456,
                time: "Há 3 horas",
                description: "Vendo comida caseira para os meus clientes. Sabor caseiro com muito amor."
            },
            {
                id: 5,
                user: "Mamã Minga",
                avatar: "MM",
                location: "Viana, Luanda",
                formalized: false,
                image: "comida.webp",
                product: "Venda de comida",
                price: "200 Kz",
                likes: 23456,
                comments: 789,
                time: "Há 4 horas",
                description: "Venda de comida nas ruas de Luanda. Preço acessível para todos."
            },
            {
                id: 6,
                user: "Cantinho do Saber",
                avatar: "CS",
                location: "Lubango, Huíla",
                formalized: true,
                image: "escolar material.webp",
                product: "Venda de materiais escolares",
                price: "Preço flexível",
                likes: 4567,
                comments: 123,
                time: "Há 6 horas",
                description: "Vendo todo tipo de material académico: cadernos, canetas, mochilas e livros."
            },
            {
                id: 7,
                user: "Cyber do Namibe",
                avatar: "CN",
                location: "Moçâmedes, Namibe",
                formalized: true,
                image: "material informatico.webp",
                product: "Venda de materiais informáticos",
                price: "Preço flexível",
                likes: 6789,
                comments: 234,
                time: "Há 8 horas",
                description: "Vendo todo tipo de material informático: computadores, acessórios, periféricos."
            },
            {
                id: 8,
                user: "Kupapata",
                avatar: "KP",
                location: "Sumbe, Cuanza Sul",
                formalized: false,
                image: "motorizada.webp",
                product: "Venda de motorizadas",
                price: "500.000 Kz",
                likes: 3456,
                comments: 89,
                time: "Há 1 dia",
                description: "Vendo todo tipo de motorizadas. Zero km e seminovas. Financiamento disponível."
            },
            {
                id: 9,
                user: "Artes do Pedro",
                avatar: "AP",
                location: "Gamek, Luanda",
                formalized: true,
                image: "pintor de quadros.webp",
                product: "Venda de quadros",
                price: "Preço flexível",
                likes: 12345,
                comments: 567,
                time: "Há 2 dias",
                description: "Faço pinturas de qualquer tipo de arte. Quadros personalizados sob encomenda."
            },
            {
                id: 10,
                user: "Cantinho do Fardo",
                avatar: "CF",
                location: "Benguela, Benguela",
                formalized: true,
                image: "roupa.webp",
                product: "Venda de roupas do fardo",
                price: "Preço flexível",
                likes: 23456,
                comments: 890,
                time: "Há 5 horas",
                description: "Vendo todo tipo de fardo: casacos, calças, vestidos, roupas infantis e muito mais."
            },
            {
                id: 11,
                user: "Reparações do Zito",
                avatar: "RZ",
                location: "Lubango, Huíla",
                formalized: true,
                image: "telefone.webp",
                product: "Arranjo todo tipo de telefone estragado",
                price: "Preço flexível",
                likes: 7890,
                comments: 345,
                time: "Há 3 horas",
                description: "Aqui todo telefone tem solução. Arranjo todo tipo de telemóvel estragado. Rapidamente."
            }
        ];

        // ============================================
        // FUNÇÃO PARA RENDERIZAR O FEED (com descrição)
        // ============================================
        function renderFeed() {
            const container = document.getElementById('feedContainer');
            if (!container) return;

            container.innerHTML = posts.map(post => `
                <div class="post-card">
                    <div class="post-header">
                        <div class="post-user">
                            <div class="post-avatar">${post.avatar}</div>
                            <div class="post-info">
                                <h4>${post.user} ${post.formalized ? '<span class="formalized-badge">✓ Formalizada</span>' : ''}</h4>
                                <div class="location"><i class="fas fa-map-marker-alt"></i> ${post.location} • ${post.time}</div>
                            </div>
                        </div>
                        <div class="post-menu"><i class="fas fa-ellipsis-h"></i></div>
                    </div>
                    <div class="post-image" style="background-image: url('${post.image}')">
                        <div class="post-price">${post.price}</div>
                    </div>
                    <div class="post-description" style="padding: 12px 16px; font-size: 14px; color: var(--gray); border-bottom: 1px solid var(--light-gray);">
                        ${post.description}
                    </div>
                    <div class="post-actions">
                        <div class="post-action" onclick="likePost(${post.id})">
                            <i class="far fa-heart"></i> <span>Curtir</span>
                        </div>
                        <div class="post-action" onclick="openChat('${post.user}')">
                            <i class="far fa-comment"></i> <span>Negociar</span>
                        </div>
                        <div class="post-action" onclick="sharePost(${post.id})">
                            <i class="far fa-share-square"></i> <span>Partilhar</span>
                        </div>
                    </div>
                    <div class="post-stats">
                        <strong>${post.likes.toLocaleString()}</strong> curtidas • <strong>${post.comments}</strong> comentários
                    </div>
                    <div class="post-comments">
                        <input type="text" class="comment-input" placeholder="Comentar como vendedor...">
                    </div>
                </div>
            `).join('');
        }

        // ============================================
        // FUNÇÕES DE INTERAÇÃO (com notificações)
        // ============================================
        function likePost(id) {
            showNotification('❤️ Curtiu esta publicação! Continue interagindo com a comunidade.');
        }

        function openChat(user) {
            showNotification(`💬 CHAT ABERTO com ${user}\n\nOlá! Vi o seu produto no MWANGOLÉ. Gostaria de negociar preço e entrega.`);
        }

        function sharePost(id) {
            showNotification('📢 Publicação partilhada! Seus clientes vão ver este produto.');
        }

        function showNotification(message) {
            const existing = document.querySelector('.notification-toast');
            if (existing) existing.remove();
            
            const toast = document.createElement('div');
            toast.className = 'notification-toast';
            toast.innerHTML = `<i class="fas fa-bell"></i> ${message}`;
            document.body.appendChild(toast);
            
            setTimeout(() => {
                toast.remove();
            }, 3000);
        }

        // ============================================
        // MEUS PRODUTOS (MINHA BARRACA)
        // ============================================
        const myProducts = [
            { name: "Tomate Fresco", price: "500 Kz/kg", image: "tomate.webp" },
            { name: "Cenoura", price: "400 Kz/kg", image: "tomate.webp" },
            { name: "Cebola", price: "400 Kz/kg", image: "tomate.webp" },
            { name: "Automóveis", price: "8.000.000 Kz", image: "carro.webp" },
            { name: "Canalização", price: "Sob consulta", image: "canalizador.webp" },
            { name: "Comida Caseira", price: "1.500 Kz", image: "Comida 1.webp" },
            { name: "Comida Rua", price: "200 Kz", image: "comida.webp" },
            { name: "Material Escolar", price: "Flexível", image: "escolar material.webp" },
            { name: "Material Informático", price: "Flexível", image: "material informatico.webp" },
            { name: "Motorizadas", price: "500.000 Kz", image: "motorizada.webp" },
            { name: "Quadros", price: "Flexível", image: "pintor de quadros.webp" },
            { name: "Roupas do Fardo", price: "Flexível", image: "roupa.webp" },
            { name: "Reparação Celular", price: "Flexível", image: "telefone.webp" }
        ];

        function renderMyProducts() {
            const container = document.getElementById('myProductsGrid');
            if (!container) return;
            
            container.innerHTML = myProducts.map(product => `
                <div class="product-item" onclick="showNotification('🛒 ${product.name} - ${product.price}\\n\\nCliente demonstrou interesse!')">
                    <div class="product-image" style="background-image: url('${product.image}')"></div>
                    <div class="product-info">
                        <div class="product-name">${product.name}</div>
                        <div class="product-price">${product.price}</div>
                    </div>
                </div>
            `).join('');
        }

        // ============================================
        // NAVEGAÇÃO ENTRE INÍCIO E MINHA BARRACA
        // ============================================
        const feedContainer = document.querySelector('.feed-central');
        const profileSection = document.getElementById('profileSection');
        
        // Garantir que os elementos existem antes de usar
        function setupNavigation() {
            const menuItems = document.querySelectorAll('.menu-item');
            if (menuItems.length >= 2) {
                // Índice 0 = Início, Índice 1 = Minha Barraca
                menuItems[0].addEventListener('click', function() {
                    if (feedContainer) feedContainer.classList.remove('hide');
                    if (profileSection) profileSection.classList.remove('active');
                    menuItems.forEach(item => item.classList.remove('active'));
                    this.classList.add('active');
                });
                
                menuItems[1].addEventListener('click', function() {
                    if (feedContainer) feedContainer.classList.add('hide');
                    if (profileSection) profileSection.classList.add('active');
                    menuItems.forEach(item => item.classList.remove('active'));
                    this.classList.add('active');
                    renderMyProducts();
                });
            }
        }

        // ============================================
        // MODAL DE PUBLICAÇÃO
        // ============================================
        const postModal = document.getElementById('postModal');
        const openPostModal = document.getElementById('openPostModal');
        const closePostModal = document.getElementById('closePostModal');

        if (openPostModal) {
            openPostModal.addEventListener('click', () => {
                if (postModal) postModal.classList.add('active');
            });
        }

        if (closePostModal) {
            closePostModal.addEventListener('click', () => {
                if (postModal) postModal.classList.remove('active');
            });
        }

        if (postModal) {
            postModal.addEventListener('click', (e) => {
                if (e.target === postModal) postModal.classList.remove('active');
            });
        }

        // ============================================
        // PERFIL
        // ============================================
        const profileBtn = document.getElementById('profileBtn');
        if (profileBtn) {
            profileBtn.addEventListener('click', () => {
                showNotification(`🏪 MINHA BARRACA DIGITAL\n\n• Clientes: 2.847\n• Produtos: 23\n• Avaliação: 4.8 ⭐\n• Segurança Social: Ativa\n• Receita este mês: 450.000 Kz`);
            });
        }

        // ============================================
        // NOTIFICAÇÕES
        // ============================================
        const notificationsIcon = document.getElementById('notificationsIcon');
        if (notificationsIcon) {
            notificationsIcon.addEventListener('click', () => {
                showNotification(`🔔 NOTIFICAÇÕES\n\n• Dona Maria curtiu seu produto\n• Peixaria da Dina comentou\n• 5 novos clientes viram sua barraca`);
            });
        }

        // ============================================
        // MOBILE MENU
        // ============================================
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        let mobileMenuOpen = false;

        if (mobileMenuBtn) {
            mobileMenuBtn.addEventListener('click', () => {
                const sidebarLeft = document.querySelector('.sidebar-left');
                const sidebarRight = document.querySelector('.sidebar-right');
                
                if (sidebarLeft && sidebarRight) {
                    if (mobileMenuOpen) {
                        sidebarLeft.style.display = '';
                        sidebarRight.style.display = '';
                    } else {
                        sidebarLeft.style.display = 'block';
                        sidebarLeft.style.position = 'fixed';
                        sidebarLeft.style.left = '0';
                        sidebarLeft.style.top = '70px';
                        sidebarLeft.style.width = '250px';
                        sidebarLeft.style.backgroundColor = 'white';
                        sidebarLeft.style.zIndex = '999';
                        sidebarLeft.style.boxShadow = 'var(--shadow)';
                        
                        sidebarRight.style.display = 'block';
                        sidebarRight.style.position = 'fixed';
                        sidebarRight.style.right = '0';
                        sidebarRight.style.top = '70px';
                        sidebarRight.style.width = '280px';
                        sidebarRight.style.backgroundColor = 'white';
                        sidebarRight.style.zIndex = '999';
                        sidebarRight.style.boxShadow = 'var(--shadow)';
                    }
                    mobileMenuOpen = !mobileMenuOpen;
                }
            });
        }

        // ============================================
        // INICIALIZAR
        // ============================================
        renderFeed();
        setupNavigation();

        console.log('🚀 MWANGOLÉ - Rede Social de Comércio de Angola | A sua barraca digital');
        console.log('📱 Conta Demo: maria_zungueira / senha: zungueira123');
    </script>