import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient, withXhr } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

import { RecipeFormComponent } from './recipe-form.component';

describe('RecipeFormComponent', () => {
    let component: RecipeFormComponent;
    let fixture: ComponentFixture<RecipeFormComponent>;
    let httpTesting: HttpTestingController;

    beforeEach(async () => {
        window.__APP_CONFIG__ = { pendingRecipeUrl: 'https://api.test/recipe/pending', submitApiKey: 'submit-key' };

        await TestBed.configureTestingModule({
            imports: [RecipeFormComponent],
            providers: [provideHttpClient(withXhr()), provideHttpClientTesting()]
        })
            .compileComponents();

        fixture = TestBed.createComponent(RecipeFormComponent);
        component = fixture.componentInstance;
        httpTesting = TestBed.inject(HttpTestingController);
        fixture.detectChanges();
    });

    afterEach(() => {
        httpTesting.verify();
        delete window.__APP_CONFIG__;
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('submits straight to home-page-api with the submit key', () => {
        component.recipeForm.patchValue({ name: 'Chili', author: 'Ryan', category: 1, instructions: 'Cook it' });
        component.ingredientsArray.at(0).patchValue({ amount: 1, name: 'onion' });

        component.onSubmit();

        const request = httpTesting.expectOne('https://api.test/recipe/pending');
        expect(request.request.method).toBe('POST');
        expect(request.request.headers.get('X-API-Key')).toBe('submit-key');
        request.flush({ id: 1 });
        expect(component.isSaving).toBe(false);
    });

    it('does not submit an incomplete form', () => {
        component.onSubmit();

        httpTesting.expectNone('https://api.test/recipe/pending');
    });
});
