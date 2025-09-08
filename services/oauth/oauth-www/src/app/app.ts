import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

interface GsiClient {
    accounts: {
        id: {
            initialize: Function
        }
    }
};

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
    protected readonly  title = signal('oauth-www');
    private             id_configuration = {
        client_id: "409116011161-ebf5blfces8od3vkiao4tuan8dk3qb4b.apps.googleusercontent.com"
    };
    private             gsi_client: GsiClient = globalThis.google;

    constructor () {
        this.ft_initializeGoogleSignIn(this.id_configuration);
    }

    private ft_initializeGoogleSignIn(conf: any) {
        /*[PENDING][UPDATE]: The only way that it's working it's setting noImplicitAny as false,
        * allowing any types (Vanilla Javascript), look for a way to be type safe with this
            * implementation.*/
        this.gsi_client.accounts.id.initialize(this.id_configuration);
    }
}
