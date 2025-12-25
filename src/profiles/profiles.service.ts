import { Injectable } from '@nestjs/common';
import { randomUUID, UUID } from 'crypto';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { NotFoundException } from '@nestjs/common';
import { ProfilesGuard } from './profiles.guard';

@Injectable()
export class ProfilesService {
  private profiles = [
    { id: randomUUID(), name: 'test1', description: 'test1 description' },
    { id: randomUUID(), name: 'test2', description: 'test2 description' },
    { id: randomUUID(), name: 'test3', description: 'test3 description' },
  ];
  findAll() {
    return this.profiles;
  }

  findOne(id: string) {
    const mathingProfile = this.profiles.find((profile) => profile.id === id);
    if (!mathingProfile) {
      throw new NotFoundException(`profile with this ${id} was not found`);
    }
    console.log(mathingProfile);
    return mathingProfile;
  }
  create(credentials: CreateProfileDto) {
    const profile = {
      id: randomUUID(),
      ...credentials,
    };
    this.profiles.push(profile);
    return profile;
  }
  update(credentials: UpdateProfileDto, id: string) {
    return this.profiles.map((el) => {
      if (el.id === id) {
        return { ...el, ...credentials, id: el.id };
      } else {
        return el;
      }
    });
  }
  remove(id: string) {
    this.profiles = this.profiles.filter((el) => el.id !== id);
  }
}
