class devJobsAvatar extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    createUrl(service, username) {
        return `https://unavatar.io/${service}/${username}`
    }

    render() {
        const service = this.getAttribute('service') ?? 'github'
        const username = this.getAttribute('username') ?? 'midudev'
        const size = this.getAttribute('size') ?? '48'

        const url = this.createUrl(service, username);

        this.shadowRoot.innerHTML = `
            <style>
                .avatar {
                    width: ${size}px;
                    height: ${size}px;
                    border-radius: 50%;
                }
            </style>
            <img
                class="avatar"
                src="${url}"
                alt=Avatar de ${username}"
                style="width: ${size}px; height: ${size}px; border-radius: 50%;"
            />
        `;
    }

    connectedCallback() {
        this.render()
    }
}

customElements.define('devjobs-avatar', devJobsAvatar);