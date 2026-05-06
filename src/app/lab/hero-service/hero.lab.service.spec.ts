import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { HeroServiceForLab } from './hero.lab.service';
import { IHero } from '../../models/ihero';

describe("hero service (for lab) http testing:", () => {

    let service: HeroServiceForLab;
    let httpMock: HttpTestingController;

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                HeroServiceForLab,
                provideHttpClient(),
                provideHttpClientTesting()
            ]
        });

        service = TestBed.inject(HeroServiceForLab);
        httpMock = TestBed.inject(HttpTestingController);
    });

    afterEach(() => {
        httpMock.verify();
    });

    it("should make a GET request to fetch hero by id and emit the returned hero", () => {
        const mockHero: IHero = { id: 1, name: "Superman" } as IHero;

        service.getHero(1).subscribe(hero => {
            expect(hero).toEqual(mockHero);
        });

        const req = httpMock.expectOne("http://localhost:3000/heroes/1");
        expect(req.request.method).toBe("GET");

        req.flush(mockHero);
    });

    it("should make a PUT request to update a hero and emit the updated hero", () => {
        const updatedHero: IHero = { id: 1, name: "Batman" } as IHero;

        service.updateHero(updatedHero).subscribe(hero => {
            expect(hero).toEqual(updatedHero);
        });

        const req = httpMock.expectOne("http://localhost:3000/heroes/1");
        expect(req.request.method).toBe("PUT");
        expect(req.request.body).toEqual(updatedHero);

        req.flush(updatedHero);
    });

});


    
