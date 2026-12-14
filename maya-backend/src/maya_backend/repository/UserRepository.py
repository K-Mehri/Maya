from sqlalchemy.orm import Session

from maya_backend.entity.UserEntity import UserEntity


def create_user(db: Session, user: UserEntity) -> UserEntity:
    db.add(user)
    db.flush()
    return user